exports.checkEligibility = async (borrower, amount, Loan) => {
  if (borrower.isBlacklisted) {
    return { eligible: false, reason: "Blacklisted" };
  }

  const activeLoan = await Loan.findOne({
    borrower: borrower._id,
    status: "Active"
  });

  if (activeLoan) {
    return { eligible: false, reason: "Has active loan" };
  }

  const limit = borrower.creditScore > 70 ? 10000 : 3000;

  if (amount > limit) {
    return { eligible: false, reason: `Limit is ${limit}` };
  }

  return { eligible: true };
};