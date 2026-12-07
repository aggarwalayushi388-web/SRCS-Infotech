
const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// CONSTANTS
// =====================================

const ALLOWED_CATEGORIES = [
  "Hartron Skill Centre",
  "TechnoGlobe",
  "SRCS",
];

// =====================================
// NORMALIZE SKILLS
// =====================================

const normalizeSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills
      .map((skill) => String(skill).trim())
      .filter(Boolean);
  }

  if (typeof skills === "string") {
    return skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
};

// =====================================
// PREPARE COURSE DATA
// =====================================

const prepareCourseData = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Invalid course data.");
  }

  const courseData = { ...body };

  // Do not allow clients to change MongoDB-managed fields
  delete courseData._id;
  delete courseData.__v;
  delete courseData.createdAt;
  delete courseData.updatedAt;

  if (courseData.name !== undefined) {
    courseData.name = String(courseData.name).trim();

    if (!courseData.name) {
      throw new Error("Course name is required.");
    }
  }

  if (courseData.category !== undefined) {
    courseData.category = String(courseData.category).trim();

    if (!ALLOWED_CATEGORIES.includes(courseData.category)) {
      throw new Error("Please select a valid course category.");
    }
  }

  if (courseData.duration !== undefined) {
    courseData.duration = String(courseData.duration).trim();

    if (!courseData.duration) {
      throw new Error("Course duration is required.");
    }
  }

  if (courseData.description !== undefined) {
    courseData.description = String(courseData.description).trim();
  }

  if (courseData.skills !== undefined) {
    courseData.skills = normalizeSkills(courseData.skills);
  }

  if (courseData.fees !== undefined) {
    const rawFee = courseData.fees;

    if (
      rawFee === "" ||
      rawFee === null ||
      String(rawFee).trim().toLowerCase() === "contact"
    ) {
      courseData.fees = null;
    } else {
      const fee = Number(rawFee);

      if (!Number.isFinite(fee) || fee < 0) {
        throw new Error("Please enter a valid course fee.");
      }

      courseData.fees = fee;
    }
  }

  if (courseData.active !== undefined) {
    if (typeof courseData.active !== "boolean") {
      throw new Error("Invalid course active status.");
    }
  }

  return courseData;
};

// =====================================
// GET ALL ACTIVE COURSES (PUBLIC)
// =====================================

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({
      active: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Get Public Courses Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch courses.",
    });
  }
});

// =====================================
// GET ALL COURSES (ADMIN ONLY)
// =====================================

router.get("/admin/all", authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Get Admin Courses Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch admin courses.",
    });
  }
});

// =====================================
// ADD NEW COURSE (ADMIN ONLY)
// =====================================

router.post("/", authMiddleware, async (req, res) => {
  try {
    const courseData = prepareCourseData(req.body);

    const course = await Course.create(courseData);

    res.status(201).json({
      success: true,
      message: "Course added successfully",
      course,
    });
  } catch (error) {
    console.error("Add Course Error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================
// UPDATE COURSE (ADMIN ONLY)
// =====================================

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const courseData = prepareCourseData(req.body);

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      {
        $set: courseData,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    console.error("Update Course Error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================
// DELETE COURSE (ADMIN ONLY)
// =====================================

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    console.error("Delete Course Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete course.",
    });
  }
});

module.exports = router;
