const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    // Unique ID from the source
    listingId: {
      type: String,
      required: true,
      unique: true,
    },

    // Company information
    company: {
      type: String,
      required: true,
      trim: true,
    },

    companyLogo: {
      type: String,
      default: "",
    },

    // Internship role
    role: {
      type: String,
      required: true,
      trim: true,
    },

    // Eligibility
    graduationYears: {
      type: [String],
      default: [],
    },

    degree: {
      type: [String],
      default: [],
    },

    branches: {
      type: [String],
      default: [],
    },

    // Skills required
    skills: {
      type: [String],
      default: [],
    },

    // Location
    location: {
      type: String,
      default: "Not specified",
    },

    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site", "Not specified"],
      default: "Not specified",
    },

    // Internship details
    duration: {
      type: String,
      default: "Not specified",
    },

    stipend: {
      type: String,
      default: "Not specified",
    },

    // Dates
    postedDate: {
      type: Date,
      default: null,
    },

    deadline: {
      type: Date,
      default: null,
    },

    // Application
    applyUrl: {
      type: String,
      required: true,
    },

    source: {
      type: String,
      default: "",
    },

    // Useful for showing newest opportunities first
    activelyHiring: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Internship",
  internshipSchema
);