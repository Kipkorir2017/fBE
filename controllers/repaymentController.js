const Loan = require("../models/Loan");

exports.repay = async (req, res) => {
  const { amount } = req.body;

  const loan = await Loan.findById(req.params.id);

  if (!loan || loan.status !== "Active") {
    return res.status(400).json({ message: "Invalid loan" });
  }

  if (amount <= 0 || amount > loan.balance) {
    return res.status(400).json({ message: "Invalid payment" });
  }

  loan.balance -= amount;
  loan.repayments.push({ amount });

  if (loan.balance === 0) {
    loan.status = "Cleared";
  }

  await loan.save();

  res.json(loan);
};