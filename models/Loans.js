const mongoose = require("mongoose");

const LoanSchema = new mongoose.Schema({
  borrower: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Borrower" 
  },

  referee: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Borrower" 
  },

  amount: Number,
  balance: Number,

  reason: String,

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "Active", "Overdue", "Cleared"],
    default: "Pending"
  },

  dueDate: Date,
  issuedAt: Date,

  repayments: [
    {
      amount: Number,
      date: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Loan", LoanSchema);