const cron = require("node-cron");
const Loan = require("../models/Loans");

cron.schedule("0 * * * *", async () => {
  await Loan.updateMany(
    {
      status: "Active",
      dueDate: { $lt: new Date() }
    },
    { status: "Overdue" }
  );
});