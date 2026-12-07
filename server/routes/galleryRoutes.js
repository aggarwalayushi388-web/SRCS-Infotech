
const express = require("express");
const mongoose = require("mongoose");
const Gallery = require("../models/Gallery");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// CONSTANTS
// =====================================

const ALLOWED_CATEGORIES = [
  "Activities",
  "Classroom",
  "Events",
  "Students",
  "Infrastructure",
];

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

// =====================================
// VALIDATE GALLERY DATA
// =====================================

const validateGalleryData = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      error: "Invalid gallery data.",
    };
  }

  const title = String(body.title || "").trim();
  const category = String(body.category || "").trim();
  const image = String(body.image || "").trim();

  if (!title || !category || !image) {
    return {
      error: "Title, category and image are required.",
    };
  }

  if (!ALLOWED_CATEGORIES.includes(category)) {
    return {
      error: "Invalid gallery category.",
    };
  }

  const imageMatch = image.match(
    /^data:image\/(jpeg|jpg|png|webp|gif);base64,([A-Za-z0-9+/]+={0,2})$/
  );

  if (!imageMatch) {
    return {
      error: "Please upload a valid image.",
    };
  }

  const base64Part = imageMatch[2];
  const imageSize = Math.ceil((base64Part.length * 3) / 4);

  if (imageSize > MAX_IMAGE_SIZE) {
    return {
      error: "Image size must be less than 2 MB.",
    };
  }

  return {
    data: {
      title,
      category,
      image,
    },
  };
};

// =====================================
// GET ALL GALLERY IMAGES (PUBLIC)
// =====================================

router.get("/", async (req, res) => {
  try {
    const gallery = await Gallery.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: gallery.length,
      gallery,
    });
  } catch (error) {
    console.error("Fetch Gallery Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch gallery images.",
    });
  }
});

// =====================================
// ADD GALLERY IMAGE (ADMIN ONLY)
// =====================================

router.post("/", authMiddleware, async (req, res) => {
  try {
    const validation = validateGalleryData(req.body);

    if (validation.error) {
      return res.status(400).json({
        success: false,
        message: validation.error,
      });
    }

    const newImage = await Gallery.create(validation.data);

    res.status(201).json({
      success: true,
      message: "Gallery image added successfully.",
      image: newImage,
    });
  } catch (error) {
    console.error("Add Gallery Image Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to add gallery image.",
    });
  }
});

// =====================================
// UPDATE GALLERY IMAGE (ADMIN ONLY)
// =====================================

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid image ID.",
      });
    }

    const validation = validateGalleryData(req.body);

    if (validation.error) {
      return res.status(400).json({
        success: false,
        message: validation.error,
      });
    }

    const updatedImage = await Gallery.findByIdAndUpdate(
      req.params.id,
      {
        $set: validation.data,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedImage) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery image updated successfully.",
      image: updatedImage,
    });
  } catch (error) {
    console.error("Update Gallery Image Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update gallery image.",
    });
  }
});

// =====================================
// DELETE GALLERY IMAGE (ADMIN ONLY)
// =====================================

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid image ID.",
      });
    }

    const deletedImage = await Gallery.findByIdAndDelete(
      req.params.id
    );

    if (!deletedImage) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery image deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Gallery Image Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete gallery image.",
    });
  }
});

module.exports = router;
