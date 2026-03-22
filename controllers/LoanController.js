const Loan = require("../models/Loans");
const Borrower = require("../models/Borrowers");
const { checkEligibility } = require("../services/eligibilityService");

exports.applyLoan = async (req, res) => {
  try {
    const { amount, reason, refereeId } = req.body;

    const borrower = await Borrower.findById(req.user.id);

    if (!borrower) {
      return res.status(404).json({ message: "Borrower not found" });
    }

    // Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    if (!reason) {
      return res.status(400).json({ message: "Reason required" });
    }

    if (!refereeId) {
      return res.status(400).json({ message: "Referee is required" });
    }

    // Prevent self-referee
    if (refereeId === borrower._id.toString()) {
      return res.status(400).json({ message: "You cannot select yourself as referee" });
    }

    // Check referee exists
    const referee = await Borrower.findById(refereeId);
    if (!referee) {
      return res.status(404).json({ message: "Referee not found" });
    }

    const eligibility = await checkEligibility(borrower, amount, Loan);

    const loan = await Loan.create({
      borrower: borrower._id,
      referee: referee._id,
      amount,
      balance: amount,
      reason,
      status: "Pending"
    });

    res.json({ loan, eligibility });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({ message: "Loan not found" });
    }

    loan.status = "Active";
    loan.issuedAt = new Date();
    loan.dueDate = new Date(Date.now() + 7 * 86400000); // 7 days

    await loan.save();

    res.json(loan);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const today = new Date();

    const populateOptions = [
      { path: "borrower", select: "firstName lastName phone" },
      { path: "referee", select: "firstName lastName phone" }
    ];

    const [pending, active, overdue, due] = await Promise.all([
      Loan.find({ status: "Pending" }).populate(populateOptions),
      Loan.find({ status: "Active" }).populate(populateOptions),
      Loan.find({ status: "Overdue" }).populate(populateOptions),
      Loan.find({ status: "Active", dueDate: { $lte: today } }).populate(populateOptions)
    ]);

    res.json({ pending, active, overdue, due });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};