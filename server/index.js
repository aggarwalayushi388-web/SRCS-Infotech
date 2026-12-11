
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");

// =====================================
// ROUTES
// =====================================

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courses");
const galleryRoutes = require("./routes/galleryRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const enquiryRoutes = require("./routes/enquiry");

const app = express();

// =====================================
// RENDER PROXY CONFIGURATION
// =====================================

app.set("trust proxy", 1);

// =====================================
// SECURITY MIDDLEWARE
// =====================================

app.use(helmet());

// =====================================
// CORS CONFIGURATION
// =====================================

const allowedOrigins = (
  process.env.CLIENT_ORIGIN || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error(
        "This origin is not allowed by CORS."
      );

      error.status = 403;

      return callback(error);
    },
    credentials: true,
  })
);

// =====================================
// API RATE LIMITING
// =====================================

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// =====================================
// BODY PARSING
// =====================================

app.use(express.json({ limit: "25mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "25mb",
  })
);

// =====================================
// COOKIE PARSER
// =====================================

app.use(cookieParser());

// =====================================
// CSRF ORIGIN PROTECTION
// =====================================

const csrfProtection = (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  let requestOrigin = req.get("Origin");

  if (!requestOrigin) {
    const referer = req.get("Referer");

    if (referer) {
      try {
        requestOrigin = new URL(referer).origin;
      } catch {
        return res.status(403).json({
          success: false,
          message: "Invalid request origin.",
        });
      }
    }
  }

  if (!requestOrigin || !allowedOrigins.includes(requestOrigin)) {
    return res.status(403).json({
      success: false,
      message: "Request blocked by security protection.",
    });
  }

  next();
};

app.use("/api", csrfProtection);

// =====================================
// HEALTH CHECK ROUTES
// =====================================

app.get("/", (req, res) => {
  res.status(200).send(
    "SRCS Infotech Backend is running"
  );
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "SRCS Backend is healthy",
  });
});

// =====================================
// API ROUTES
// =====================================

app.use("/api/auth", authRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/gallery", galleryRoutes);

app.use("/api/testimonials", testimonialRoutes);

app.use("/api/enquiries", enquiryRoutes);

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// =====================================
// GLOBAL ERROR HANDLER
// =====================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode =
    err.status || err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal Server Error"
        : err.message || "Request failed",
  });
});

// =====================================
// SERVER START
// =====================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("SRCS Infotech Backend Started");
      console.log(`Port: ${PORT}`);
      console.log(
        `Environment: ${process.env.NODE_ENV || "development"}`
      );
      console.log("--------------------------------");
    });
  } catch (error) {
    console.error(
      "Server Startup Failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();
