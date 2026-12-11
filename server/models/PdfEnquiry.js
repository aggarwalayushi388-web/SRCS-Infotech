
const mongoose = require("mongoose");

const pdfEnquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
    institute: {
      type: String,
      trim: true,
      default: "",
    },
    duration: {
      type: String,
      trim: true,
      default: "",
    },
    enquiryType: {
      type: String,
      enum: ["pdf"],
      default: "pdf",
    },
  },
  {
    timestamps: true,
    collection: "pdfenquiries",
  }
);

module.exports = mongoose.model("PdfEnquiry", pdfEnquirySchema);
