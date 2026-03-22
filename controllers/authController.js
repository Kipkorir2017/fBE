// const Borrower = require("../models/Borrowers"); // ✅ fixed name
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");

// // 🔹 Send OTP
// exports.sendOTP = async (req, res) => {
//   try {
//     const { phone } = req.body;

//     if (!phone) {
//       return res.status(400).json({ message: "Phone is required" });
//     }

//     const user = await Borrower.findOne({ phone });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Generate OTP
//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     // Hash OTP before saving (SECURITY BEST PRACTICE)
//     const hashedOtp = await bcrypt.hash(otp, 10);

//     user.otp = hashedOtp;
//     user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes

//     await user.save();

//     console.log("OTP (for testing):", otp); // ⚠️ Remove in production

//     res.json({ message: "OTP sent successfully" });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };



// // 🔹 Verify OTP
// exports.verifyOTP = async (req, res) => {
//   try {
//     const { phone, otp } = req.body;

//     if (!phone || !otp) {
//       return res.status(400).json({ message: "Phone and OTP are required" });
//     }

//     const user = await Borrower.findOne({ phone });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Check expiry FIRST
//     if (!user.otpExpires || user.otpExpires < Date.now()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     // Compare hashed OTP
//     const isMatch = await bcrypt.compare(otp.toString().trim(), user.otp);

//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     // Success → verify user
//     user.isVerified = true;
//     user.otp = null;
//     user.otpExpires = null;

//     await user.save();

//     // Generate JWT
//     const token = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET || "SECRET",
//       { expiresIn: "7d" }
//     );

//     res.json({
//       message: "Login successful",
//       token,
//       user
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const Borrower = require("../models/Borrowers");
const jwt = require("jsonwebtoken");


exports.sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone is required" });
    }

    const user = await Borrower.findOne({ phone });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP in plain text
    user.otp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes

    await user.save();

    console.log("OTP (for testing):", otp); // ⚠️ Remove in production

    res.json({ message: "OTP sent successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 Verify OTP (NO HASH COMPARISON)
exports.verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ message: "Phone and OTP are required" });
    }

    const user = await Borrower.findOne({ phone });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check expiry FIRST
    if (!user.otpExpires || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // Direct comparison
    if (otp.toString().trim() !== user.otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Success → verify user
    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "SECRET",
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};