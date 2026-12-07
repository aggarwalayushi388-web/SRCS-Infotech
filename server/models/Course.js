
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    // =====================================
    // COURSE NAME
    // =====================================

    name: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
    },

    // =====================================
    // COURSE CATEGORY
    // =====================================

    category: {
      type: String,
      required: [true, "Course category is required"],
      enum: {
        values: [
          "Hartron Skill Centre",
          "TechnoGlobe",
          "SRCS",
        ],
        message: "Please select a valid course category.",
      },
      trim: true,
    },

    // =====================================
    // COURSE DURATION
    // =====================================

    duration: {
      type: String,
      required: [true, "Course duration is required"],
      trim: true,
    },

    // =====================================
    // COURSE FEES
    // =====================================

    fees: {
      type: Number,
      default: null,
      min: [0, "Course fee cannot be negative"],
    },

    // =====================================
    // COURSE LEVEL
    // =====================================

    level: {
      type: String,
      default: "",
      trim: true,
    },

    // =====================================
    // COURSE DESCRIPTION
    // =====================================

    description: {
      type: String,
      default: "",
      trim: true,
    },

    // =====================================
    // COURSE SKILLS
    // =====================================

    skills: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
    },

    // =====================================
    // COURSE STATUS
    // =====================================

    active: {
      type: Boolean,
      default: true,
    },

    // =====================================
    // COURSE PDF
    // =====================================

    pdfName: {
      type: String,
      default: "",
      trim: true,
    },

    pdfData: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// =====================================
// MODEL EXPORT
// =====================================

module.exports = mongoose.model("Course", courseSchema);
