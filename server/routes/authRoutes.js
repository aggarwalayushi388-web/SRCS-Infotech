
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");

const Admin = require("../models/Admin");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const isProduction = process.env.NODE_ENV === "production";

// =====================================
// COOKIE OPTIONS
// =====================================

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: 8 * 60 * 60 * 1000,
};

// =====================================
// LOGIN RATE LIMIT
// =====================================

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

// =====================================
// CHANGE CREDENTIALS RATE LIMIT
// =====================================

const credentialsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Try again later.",
  },
});

// =====================================
// LOGIN
// =====================================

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

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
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

// =====================================
// CHECK ADMIN SESSION
// =====================================

router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      name: req.admin.name,
      email: req.admin.email,
    },
  });
});

// =====================================
// CHANGE ADMIN EMAIL AND PASSWORD
// =====================================

router.patch(
  "/change-credentials",
  authMiddleware,
  credentialsLimiter,
  async (req, res) => {
    try {
      const { currentPassword, newEmail, newPassword } = req.body;

      if (!currentPassword || !newEmail?.trim() || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "All fields are required.",
        });
      }

      const email = newEmail.trim().toLowerCase();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address.",
        });
      }

      if (newPassword.length < 12) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 12 characters long.",
        });
      }

      if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured.");
      }

      // Find logged-in admin
      const admin = await Admin.findById(req.admin._id).select("+password");

      if (!admin || !admin.active || admin.role !== "admin") {
        return res.status(401).json({
          success: false,
          message: "Admin account not found.",
        });
      }

      // Verify current password
      const passwordCorrect = await bcrypt.compare(
        currentPassword,
        admin.password
      );

      if (!passwordCorrect) {
        return res.status(401).json({
          success: false,
          message: "Current password is incorrect.",
        });
      }

      // Check duplicate email
      const existingAdmin = await Admin.findOne({
        email,
        _id: { $ne: admin._id },
      });

      if (existingAdmin) {
        return res.status(409).json({
          success: false,
          message: "This email is already registered.",
        });
      }

      // Update credentials
      admin.email = email;
      admin.password = await bcrypt.hash(newPassword, 12);

      await admin.save();

      // Issue a fresh login token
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
        message: "Admin credentials updated successfully.",
        admin: {
          name: admin.name,
          email: admin.email,
        },
      });
    } catch (error) {
      console.error("Change admin credentials error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to update credentials.",
      });
    }
  }
);

// =====================================
// LOGOUT
// =====================================

router.post("/logout", (req, res) => {
  res.clearCookie("srcs_admin_token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
});

module.exports = router;
