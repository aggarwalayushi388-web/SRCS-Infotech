
const express = require("express");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const courses = [
  "Basic Computer Course",
  "MS Office & Excel",
  "Tally & Accounting",
  "Data Analytics",
  "Programming",
  "Web Development",
  "Other Enquiry",
];

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many enquiries. Please try again later.",
  },
});

// =====================================
// GET ENQUIRIES (ADMIN ONLY)
// SEARCH + COURSE FILTER + PAGINATION
// =====================================

router.get("/", authMiddleware, async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const page = Math.max(
      1,
      Number.parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 10)
    );

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const course =
      typeof req.query.course === "string"
        ? req.query.course.trim()
        : "";

    const startDate =
      typeof req.query.startDate === "string"
        ? req.query.startDate
        : "";

    const endDate =
      typeof req.query.endDate === "string"
        ? req.query.endDate
        : "";

    const filter = {};

    // SEARCH BY NAME, EMAIL OR PHONE
    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
        { phone: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    // EXACT COURSE FILTER
    if (course) {
      if (!courses.includes(course)) {
        return res.status(400).json({
          success: false,
          message: "Invalid course selected.",
        });
      }

      // Only selected course enquiries will be returned.
      filter.course = course;
    }

    // DATE FILTER
    if (startDate || endDate) {
      const dateFilter = {};

      if (startDate) {
        const start = new Date(startDate);

        if (Number.isNaN(start.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Invalid start date.",
          });
        }

        dateFilter.$gte = start;
      }

      if (endDate) {
        const end = new Date(endDate);

        if (Number.isNaN(end.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Invalid end date.",
          });
        }

        dateFilter.$lte = end;
      }

      if (
        dateFilter.$gte &&
        dateFilter.$lte &&
        dateFilter.$gte > dateFilter.$lte
      ) {
        return res.status(400).json({
          success: false,
          message: "Start date cannot be after end date.",
        });
      }

      filter.createdAt = dateFilter;
    }

    // COUNT FILTERED ENQUIRIES
    const total = await Enquiry.countDocuments(filter);

    // FETCH FILTERED ENQUIRIES
    const enquiries = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      enquiries,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });

  } catch (error) {
    console.error("Get enquiries error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch enquiries.",
    });
  }
});

// =====================================
// DELETE ENQUIRY (ADMIN ONLY)
// =====================================

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID.",
      });
    }

    const deletedEnquiry = await Enquiry.findByIdAndDelete(id);

    if (!deletedEnquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
      deletedId: deletedEnquiry._id,
    });

  } catch (error) {
    console.error("Delete enquiry error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete enquiry.",
    });
  }
});

// =====================================
// POST NEW ENQUIRY
// =====================================

router.post("/", enquiryLimiter, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      course,
      message,
    } = req.body || {};

    const cleanName =
      typeof name === "string" ? name.trim() : "";

    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";

    const cleanPhone =
      typeof phone === "string" ? phone.trim() : "";

    const cleanCourse =
      typeof course === "string" ? course.trim() : "";

    const cleanMessage =
      typeof message === "string" ? message.trim() : "";

    // NAME VALIDATION
    if (cleanName.length < 2 || cleanName.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    // EMAIL VALIDATION
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email.",
      });
    }

    // PHONE VALIDATION
    if (!/^[0-9+\-\s()]{7,20}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number.",
      });
    }

    // COURSE VALIDATION
    if (!courses.includes(cleanCourse)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid course.",
      });
    }

    // MESSAGE VALIDATION
    if (cleanMessage.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long.",
      });
    }

    // SAVE ENQUIRY IN DATABASE
    const enquiry = await Enquiry.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      course: cleanCourse,
      message: cleanMessage,
    });

    // EMAIL CONFIGURATION
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      ENQUIRY_RECEIVER_EMAIL,
    } = process.env;

    if (
      !SMTP_HOST ||
      !SMTP_PORT ||
      !SMTP_USER ||
      !SMTP_PASS ||
      !ENQUIRY_RECEIVER_EMAIL
    ) {
      console.error("Email configuration is incomplete.");

      return res.status(202).json({
        success: true,
        saved: true,
        emailSent: false,
        message:
          "Enquiry saved. Email notification is temporarily unavailable.",
      });
    }

    const port = Number(SMTP_PORT);

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS.replace(/\s/g, ""),
      },
    });

    // SEND EMAIL NOTIFICATION
    await transporter.sendMail({
      from: `"SRCS Infotech Website" <${SMTP_USER}>`,
      to: ENQUIRY_RECEIVER_EMAIL,
      replyTo: cleanEmail,
      subject: `New Course Enquiry - ${cleanName}`,
      text: `
New Website Enquiry

Name: ${cleanName}
Email: ${cleanEmail}
Phone: ${cleanPhone}
Course: ${cleanCourse}
Message: ${cleanMessage || "No message provided"}
      `,
    });

    return res.status(201).json({
      success: true,
      saved: true,
      emailSent: true,
      message: "Your enquiry has been submitted successfully!",
    });

  } catch (error) {
    console.error("Enquiry error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your enquiry right now.",
    });
  }
});

module.exports = router;
