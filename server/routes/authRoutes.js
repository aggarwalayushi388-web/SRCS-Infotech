
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const Admin = require("../models/Admin");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: 8 * 60 * 60 * 1000,
};

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Try again later.",
  },
});

// LOGIN
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!admin || !admin.active || admin.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials.",
      });
    }

    const isNameCorrect =
      admin.name.toLowerCase() === name.trim().toLowerCase();

    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isNameCorrect || !isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials.",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id.toString(),
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "8h",
      }
    );

    res.cookie("srcs_admin_token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      admin: {
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
});

// CHECK SESSION
router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      name: req.admin.name,
      email: req.admin.email,
    },
  });
});

// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("srcs_admin_token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
});

module.exports = router;
