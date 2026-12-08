
const express = require("express");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
const Enquiry = require("../models/Enquiry");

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

router.post("/", enquiryLimiter, async (req, res) => {
  try {
    const { name, email, phone, course, message } = req.body || {};

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const cleanCourse = typeof course === "string" ? course.trim() : "";
    const cleanMessage = typeof message === "string" ? message.trim() : "";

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

    if (!courses.includes(cleanCourse)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid course.",
      });
    }

    if (cleanMessage.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long.",
      });
    }

    // Save enquiry in MongoDB
    const enquiry = await Enquiry.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      course: cleanCourse,
      message: cleanMessage,
    });

    // Email configuration
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      ENQUIRY_RECEIVER_EMAIL,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER ||
        !SMTP_PASS || !ENQUIRY_RECEIVER_EMAIL) {
      console.error("Email configuration is incomplete.");

      return res.status(202).json({
        success: true,
        saved: true,
        emailSent: false,
        message: "Enquiry saved. Email notification is temporarily unavailable.",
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
