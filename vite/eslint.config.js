
import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

const app = express();

// =====================================
// ENVIRONMENT VARIABLES
// =====================================

const PORT = process.env.PORT || 5000;

const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || "http://localhost:5173";

// =====================================
// SECURITY MIDDLEWARE
// =====================================

app.use(helmet());

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// =====================================
// ENQUIRY MODEL
// =====================================

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    course: {
      type: String,
      required: true,
      trim: true,
    },

    courseId: {
      type: Number,
      default: null,
    },

    duration: {
      type: String,
      default: "",
    },

    enquiryType: {
      type: String,
      default: "contact",
    },

    institute: {
      type: String,
      default: "SRCS Infotech",
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("SRCS Hartron Skill Centre Backend is running!");
});

// =====================================
// HEALTH CHECK ROUTE
// =====================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SRCS API is running successfully",

    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Not connected",
  });
});

// =====================================
// POST ENQUIRY API
// =====================================

app.post("/api/enquiries", async (req, res, next) => {
  try {
    // Check database connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: "Database is not connected.",
      });
    }

    const {
      name,
      mobile,
      email,
      course,
      courseId,
      duration,
      enquiryType,
      institute,
    } = req.body;

    // Required field validation
    if (!name || !mobile || !email || !course) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Mobile validation
    if (!/^[6-9]\d{9}$/.test(String(mobile))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mobile number.",
      });
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Save enquiry in MongoDB
    const newEnquiry = await Enquiry.create({
      name,
      mobile,
      email,
      course,
      courseId,
      duration,
      enquiryType,
      institute,
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      enquiryId: newEnquiry._id,
    });
  } catch (error) {
    next(error);
  }
});

// =====================================
// 404 ROUTE
// =====================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// =====================================
// ERROR HANDLER
// =====================================

app.use((err, req, res, next) => {
  // Express error middleware requires all four parameters.
  // Referencing next prevents the ESLint unused-vars warning.
  void next;

  console.error("API Error:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: "Something went wrong on the server.",
  });
});

// =====================================
// START SERVER
// =====================================

const startServer = async () => {
  try {
    // Connect MongoDB
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);

      console.log("MongoDB connected successfully");
    } else {
      console.log("WARNING: MONGO_URI is not configured.");
    }

    // Start Express server
    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("SRCS BACKEND STARTED");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log("--------------------------------");
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);

    process.exit(1);
  }
};

startServer();
