
const mongoose = require("mongoose");

// =====================================
// ALLOWED GALLERY CATEGORIES
// =====================================

const ALLOWED_CATEGORIES = [
  "Activities",
  "Classroom",
  "Events",
  "Students",
  "Infrastructure",
];

// =====================================
// GALLERY SCHEMA
// =====================================

const gallerySchema = new mongoose.Schema(
  {
    // Image title
    title: {
      type: String,
      required: [true, "Image title is required"],
      trim: true,
    },

    // Gallery category
    category: {
      type: String,
      required: [true, "Gallery category is required"],
      enum: {
        values: ALLOWED_CATEGORIES,
        message: "Please select a valid gallery category.",
      },
      default: "Activities",
      trim: true,
    },

    // Base64 image data
    image: {
      type: String,
      required: [true, "Gallery image is required"],
      validate: {
        validator: (value) => {
          return (
            typeof value === "string" &&
            /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(
              value
            )
          );
        },
        message: "Please provide a valid image.",
      },
    },
  },
  {
    timestamps: true,
  }
);

// =====================================
// MODEL EXPORT
// =====================================

module.exports = mongoose.model("Gallery", gallerySchema);
