
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Profile details
  name: { type: String, default: "" },
  college: { type: String, default: "" },
  branch: { type: String, default: "" },
  graduationYear: { type: String, default: "" },

  isVerified: { type: Boolean, default: false },
  verificationToken: String,

  // Forgot Password Fields
  resetToken: String,
  resetTokenExpiry: Date,
});

module.exports = mongoose.model("User", userSchema);