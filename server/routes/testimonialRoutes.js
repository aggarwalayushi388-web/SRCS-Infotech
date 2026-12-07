
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");

const Testimonial = require("../models/Testimonial");
const cloudinary = require("../config/cloudinary");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// MULTER CONFIGURATION
// =====================================

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "video/mp4",
      "video/webm",
      "video/quicktime",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only MP4, WebM and MOV videos are allowed.")
      );
    }

    cb(null, true);
  },
});

// =====================================
// CLOUDINARY VIDEO UPLOAD
// =====================================

const uploadVideoToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    if (!Buffer.isBuffer(fileBuffer) || !fileBuffer.length) {
      return reject(new Error("Video file buffer is empty."));
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "srcs-testimonials",
        resource_type: "video",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result?.secure_url || !result?.public_id) {
          return reject(
            new Error("Cloudinary did not return a valid video.")
          );
        }

        resolve(result);
      }
    );

    stream.on("error", reject);
    stream.end(fileBuffer);
  });
};

// =====================================
// CLOUDINARY VIDEO DELETE
// =====================================

const deleteCloudinaryVideo = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "video",
    });
  } catch (error) {
    console.error("[Cloudinary Delete Error]", error);
  }
};

// =====================================
// PREPARE TESTIMONIAL DATA
// =====================================

const prepareTestimonialData = (body, existing = {}) => {
  const name = body.name ?? existing.name ?? "";
  const course = body.course ?? existing.course ?? "";
  const message = body.message ?? existing.message ?? "";

  const rating = Number(body.rating ?? existing.rating ?? 5);

  const videoType =
    body.videoType ?? existing.videoType ?? "none";

  const videoUrl =
    body.videoUrl ?? existing.videoUrl ?? "";

  if (!String(name).trim()) {
    throw new Error("Student name is required.");
  }

  if (!String(course).trim()) {
    throw new Error("Course name is required.");
  }

  if (!String(message).trim()) {
    throw new Error("Student feedback is required.");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5.");
  }

  if (!["none", "url", "upload"].includes(videoType)) {
    throw new Error("Invalid video type.");
  }

  const cleanedVideoUrl = String(videoUrl).trim();

  if (videoType === "url") {
    try {
      const parsedUrl = new URL(cleanedVideoUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error();
      }
    } catch {
      throw new Error("Please enter a valid video URL.");
    }
  }

  return {
    name: String(name).trim(),
    course: String(course).trim(),
    message: String(message).trim(),
    rating,
    videoType,
    videoUrl: cleanedVideoUrl,
  };
};

// =====================================
// GET ACTIVE TESTIMONIALS (PUBLIC)
// GET /api/testimonials
// =====================================

router.get("/", async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({
      active: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: testimonials.length,
      testimonials,
    });
  } catch (error) {
    next(error);
  }
});

// =====================================
// GET ALL TESTIMONIALS (ADMIN ONLY)
// GET /api/testimonials/admin/all
// =====================================

router.get(
  "/admin/all",
  authMiddleware,
  async (req, res, next) => {
    try {
      const testimonials = await Testimonial.find().sort({
        createdAt: -1,
      });

      res.status(200).json({
        success: true,
        count: testimonials.length,
        testimonials,
      });
    } catch (error) {
      next(error);
    }
  }
);

// =====================================
// ADD TESTIMONIAL (ADMIN ONLY)
// POST /api/testimonials
// =====================================

router.post(
  "/",
  authMiddleware,
  upload.single("video"),
  async (req, res, next) => {
    let uploadedPublicId = "";

    try {
      const testimonialData = prepareTestimonialData(req.body);

      if (testimonialData.videoType === "upload") {
        if (!req.file) {
          return res.status(400).json({
            success: false,
            message: "Please select a video to upload.",
          });
        }

        console.log("[Testimonials] Starting Cloudinary upload...");
        console.log("[Testimonials] File MIME:", req.file.mimetype);
        console.log("[Testimonials] File size:", req.file.size);

        const result = await uploadVideoToCloudinary(req.file.buffer);

        testimonialData.videoUrl = result.secure_url;
        uploadedPublicId = result.public_id;

        console.log("[Testimonials] Cloudinary upload successful.");
      }

      if (testimonialData.videoType === "none") {
        testimonialData.videoUrl = "";
      }

      const testimonial = await Testimonial.create({
        ...testimonialData,
        videoPublicId: uploadedPublicId,
      });

      res.status(201).json({
        success: true,
        message: "Testimonial added successfully.",
        testimonial,
      });
    } catch (error) {
      if (uploadedPublicId) {
        await deleteCloudinaryVideo(uploadedPublicId);
      }

      next(error);
    }
  }
);

// =====================================
// UPDATE TESTIMONIAL (ADMIN ONLY)
// PUT /api/testimonials/:id
// =====================================

router.put(
  "/:id",
  authMiddleware,
  upload.single("video"),
  async (req, res, next) => {
    let newPublicId = "";

    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid testimonial ID.",
        });
      }

      const testimonial = await Testimonial.findById(req.params.id);

      if (!testimonial) {
        return res.status(404).json({
          success: false,
          message: "Testimonial not found.",
        });
      }

      const oldPublicId = testimonial.videoPublicId;

      const updatedData = prepareTestimonialData(
        req.body,
        testimonial.toObject()
      );

      let nextVideoUrl = testimonial.videoUrl;
      let nextPublicId = testimonial.videoPublicId;

      if (updatedData.videoType === "none") {
        nextVideoUrl = "";
        nextPublicId = "";
      }

      if (updatedData.videoType === "url") {
        nextVideoUrl = updatedData.videoUrl;
        nextPublicId = "";
      }

      if (updatedData.videoType === "upload") {
        if (req.file) {
          console.log("[Testimonials] Updating Cloudinary video...");

          const result = await uploadVideoToCloudinary(req.file.buffer);

          nextVideoUrl = result.secure_url;
          nextPublicId = result.public_id;
          newPublicId = result.public_id;
        } else if (
          testimonial.videoType !== "upload" ||
          !testimonial.videoUrl
        ) {
          return res.status(400).json({
            success: false,
            message: "Please select a video to upload.",
          });
        }
      }

      testimonial.name = updatedData.name;
      testimonial.course = updatedData.course;
      testimonial.message = updatedData.message;
      testimonial.rating = updatedData.rating;
      testimonial.videoType = updatedData.videoType;
      testimonial.videoUrl = nextVideoUrl;
      testimonial.videoPublicId = nextPublicId;

      await testimonial.save();

      if (oldPublicId && oldPublicId !== nextPublicId) {
        await deleteCloudinaryVideo(oldPublicId);
      }

      res.status(200).json({
        success: true,
        message: "Testimonial updated successfully.",
        testimonial,
      });
    } catch (error) {
      if (newPublicId) {
        await deleteCloudinaryVideo(newPublicId);
      }

      next(error);
    }
  }
);

// =====================================
// DELETE TESTIMONIAL (ADMIN ONLY)
// DELETE /api/testimonials/:id
// =====================================

router.delete(
  "/:id",
  authMiddleware,
  async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid testimonial ID.",
        });
      }

      const testimonial = await Testimonial.findById(req.params.id);

      if (!testimonial) {
        return res.status(404).json({
          success: false,
          message: "Testimonial not found.",
        });
      }

      await Testimonial.findByIdAndDelete(req.params.id);

      if (testimonial.videoPublicId) {
        await deleteCloudinaryVideo(testimonial.videoPublicId);
      }

      res.status(200).json({
        success: true,
        message: "Testimonial deleted successfully.",
      });
    } catch (error) {
      next(error);
    }
  }
);

// =====================================
// CENTRAL TESTIMONIAL ERROR HANDLER
// =====================================

router.use((error, req, res, next) => {
  console.error("\n========== TESTIMONIAL API ERROR ==========");
  console.error("Route:", req.method, req.originalUrl);
  console.error("Error:", error);
  console.error("Stack:", error.stack);
  console.error("===========================================\n");

  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "Video size must be less than 100 MB."
          : error.message,
    });
  }

  if (
    error.message ===
    "Only MP4, WebM and MOV videos are allowed."
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  const isDevelopment = process.env.NODE_ENV !== "production";

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    ...(isDevelopment && {
      debugMessage: error.message,
    }),
  });
});

// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;
