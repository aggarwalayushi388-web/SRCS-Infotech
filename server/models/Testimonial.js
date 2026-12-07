
const mongoose = require("mongoose");

// =====================================
// TESTIMONIAL SCHEMA
// =====================================

const testimonialSchema = new mongoose.Schema(
  {
    // =====================================
    // STUDENT NAME
    // =====================================

    name: {
      type: String,
      required: [true, "Student name is required."],
      trim: true,
    },

    // =====================================
    // COURSE NAME
    // =====================================

    course: {
      type: String,
      required: [true, "Course name is required."],
      trim: true,
    },

    // =====================================
    // STUDENT FEEDBACK
    // =====================================

    message: {
      type: String,
      required: [true, "Student feedback is required."],
      trim: true,
    },

    // =====================================
    // STAR RATING
    // =====================================

    rating: {
      type: Number,
      min: [1, "Rating must be at least 1."],
      max: [5, "Rating cannot exceed 5."],
      default: 5,
    },

    // =====================================
    // VIDEO TYPE
    // =====================================

    videoType: {
      type: String,
      enum: {
        values: ["none", "url", "upload"],
        message: "Invalid testimonial video type.",
      },
      default: "none",
    },

    // =====================================
    // VIDEO URL
    // =====================================

    videoUrl: {
      type: String,
      default: "",
      trim: true,
    },

    // =====================================
    // CLOUDINARY PUBLIC ID
    // =====================================

    videoPublicId: {
      type: String,
      default: "",
      trim: true,
    },

    // =====================================
    // TESTIMONIAL STATUS
    // =====================================

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// =====================================
// MODEL EXPORT
// =====================================

// Prevent OverwriteModelError during repeated imports
const Testimonial =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", testimonialSchema);

module.exports = Testimonial;
