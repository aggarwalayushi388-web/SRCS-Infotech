
const express = require("express");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");

const Enquiry = require("../models/Enquiry");
const PdfEnquiry = require("../models/PdfEnquiry");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// RATE LIMITER
// =====================================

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
// GOOGLE SHEETS INTEGRATION
// =====================================

const saveToGoogleSheet = async (enquiry, source) => {
  const {
    GOOGLE_SCRIPT_URL,
    GOOGLE_SHEET_SECRET,
  } = process.env;

  if (!GOOGLE_SCRIPT_URL || !GOOGLE_SHEET_SECRET) {
    console.error("Google Sheets configuration is incomplete.");
    return false;
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: GOOGLE_SHEET_SECRET,
        id: enquiry._id.toString(),
        source,
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        course: enquiry.course,
        institute: enquiry.institute || "",
        message: source === "pdf" ? "" : enquiry.message || "",
      }),
      signal: AbortSignal.timeout(15000),
    });

    const result = await response.json();

    // =====================================
    // GOOGLE SHEETS DIAGNOSTICS
    // =====================================

    if (!response.ok || !result.success) {
      console.error(
        "Google Sheets response:",
        JSON.stringify({
          message: result.message,
          diagnostics: result.diagnostics || null,
        })
      );

      throw new Error(
        result.message || "Google Sheets save failed."
      );
    }

    console.log(
      `Enquiry saved to Google Sheets: ${result.sheet}`
    );

    return true;

  } catch (error) {
    console.error("Google Sheets error:", error.message);
    return false;
  }
};

// =====================================
// GET ENQUIRIES (ADMIN ONLY)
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

    const enquiryType =
      typeof req.query.enquiryType === "string"
        ? req.query.enquiryType.trim().toLowerCase()
        : "contact";

    const startDate =
      typeof req.query.startDate === "string"
        ? req.query.startDate
        : "";

    const endDate =
      typeof req.query.endDate === "string"
        ? req.query.endDate
        : "";

    if (!["contact", "pdf"].includes(enquiryType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry type.",
      });
    }

    const EnquiryModel =
      enquiryType === "pdf" ? PdfEnquiry : Enquiry;

    const filter = {};
    const andConditions = [];

    // SEARCH FILTER

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      andConditions.push({
        $or: [
          { name: { $regex: escapedSearch, $options: "i" } },
          { email: { $regex: escapedSearch, $options: "i" } },
          { phone: { $regex: escapedSearch, $options: "i" } },
          { course: { $regex: escapedSearch, $options: "i" } },
          { institute: { $regex: escapedSearch, $options: "i" } },
        ],
      });
    }

    // COURSE FILTER

    if (course) {
      filter.course = course;
    }

    // CONTACT FILTER

    if (enquiryType === "contact") {
      andConditions.push({
        $or: [
          { enquiryType: "contact" },
          { enquiryType: { $exists: false } },
          { enquiryType: null },
          { enquiryType: "" },
        ],
      });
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

    if (andConditions.length > 0) {
      filter.$and = andConditions;
    }

    const total = await EnquiryModel.countDocuments(filter);

    const enquiries = await EnquiryModel.find(filter)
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

    let deletedEnquiry = await PdfEnquiry.findByIdAndDelete(id);

    if (!deletedEnquiry) {
      deletedEnquiry = await Enquiry.findByIdAndDelete(id);
    }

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
      mobile,
      course,
      message,
      institute,
      duration,
      enquiryType,
      source,
    } = req.body || {};

    const cleanName =
      typeof name === "string" ? name.trim() : "";

    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";

    const cleanPhone =
      typeof phone === "string"
        ? phone.trim()
        : typeof mobile === "string"
          ? mobile.trim()
          : "";

    const cleanCourse =
      typeof course === "string" ? course.trim() : "";

    const cleanMessage =
      typeof message === "string" ? message.trim() : "";

    const cleanInstitute =
      typeof institute === "string" ? institute.trim() : "";

    const cleanDuration =
      typeof duration === "string" ? duration.trim() : "";

    const cleanEnquiryType =
      typeof enquiryType === "string"
        ? enquiryType.trim().toLowerCase()
        : "contact";

    const cleanSource =
      typeof source === "string"
        ? source.trim().toLowerCase()
        : "";

    // DETERMINE GOOGLE SHEETS SOURCE

    const sheetSource =
      cleanEnquiryType === "pdf" || cleanSource === "pdf"
        ? "pdf"
        : cleanSource === "course-popup"
          ? "course-popup"
          : "contact";

    // =====================================
    // VALIDATION
    // =====================================

    if (cleanName.length < 2 || cleanName.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email.",
      });
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number.",
      });
    }

    if (cleanCourse.length < 2 || cleanCourse.length > 120) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid course name.",
      });
    }

    if (
      cleanInstitute.length > 100 ||
      cleanDuration.length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry details.",
      });
    }

    if (!["contact", "pdf"].includes(cleanEnquiryType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry type.",
      });
    }

    if (cleanMessage.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long.",
      });
    }

    // =====================================
    // SAVE TO MONGODB
    // =====================================

    const EnquiryModel =
      cleanEnquiryType === "pdf" ? PdfEnquiry : Enquiry;

    const enquiry = await EnquiryModel.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      course: cleanCourse,
      message: cleanMessage,
      institute: cleanInstitute,
      duration: cleanDuration,
      enquiryType: cleanEnquiryType,
    });

    // =====================================
    // SAVE TO GOOGLE SHEETS
    // =====================================

    const sheetSaved = await saveToGoogleSheet(
      enquiry,
      sheetSource
    );

    // =====================================
    // EMAIL CONFIGURATION
    // =====================================

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      ENQUIRY_RECEIVER_EMAIL,
    } = process.env;

    let emailSent = false;

    if (
      SMTP_HOST &&
      SMTP_PORT &&
      SMTP_USER &&
      SMTP_PASS &&
      ENQUIRY_RECEIVER_EMAIL
    ) {
      try {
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

        await transporter.sendMail({
          from: `"SRCS Infotech Website" <${SMTP_USER}>`,
          to: ENQUIRY_RECEIVER_EMAIL,
          replyTo: cleanEmail,
          subject:
            cleanEnquiryType === "pdf"
              ? `New PDF Download Enquiry - ${cleanName}`
              : `New Course Enquiry - ${cleanName}`,
          text: `
New Website Enquiry

Name: ${cleanName}
Email: ${cleanEmail}
Phone: ${cleanPhone}
Institute: ${cleanInstitute || "Not specified"}
Course: ${cleanCourse}
Duration: ${cleanDuration || "Not specified"}
Enquiry Type: ${sheetSource}
Message: ${cleanMessage || "No message provided"}
          `,
        });

        emailSent = true;

        console.log("Enquiry notification email sent.");

      } catch (emailError) {
        console.error(
          "Email sending error:",
          emailError.message
        );
      }

    } else {
      console.error("Email configuration is incomplete.");
    }

    // =====================================
    // RESPONSE
    // =====================================

    return res.status(201).json({
      success: true,
      saved: true,
      emailSent,
      sheetSaved,
      enquiryType: cleanEnquiryType,
      source: sheetSource,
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
