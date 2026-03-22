const mongoose = require("mongoose");

const BorrowerSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  nationalId: { type: String, unique: true },
  phone: { type: String, unique: true },

  location: String,

  // Auth
  isVerified: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,

  // Risk
  creditScore: { type: Number, default: 50 },
  isBlacklisted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Borrower", BorrowerSchema);