const Borrower = require("../models/Borrowers");

exports.register = async (req, res) => {
  const { firstName, lastName, nationalId, phone, location } = req.body;
console.log("Request body:", req.body);
  let existing = await Borrower.findOne({ phone });
  if (existing) return res.status(400).json({ message: "User exists" });

  const user = await Borrower.create({
    firstName,
    lastName,
    nationalId,
    phone,
    location
  });

  res.status(201).json(user);
};