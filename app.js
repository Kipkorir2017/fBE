const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
app.use(express.json());

connectDB();


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/loans", require("./routes/loanRoutes"));


app.use("/api/borrowers", require("./routes/BorrowerRoutes"));

require("./jobs/overdueJob");

app.listen(5000, () => console.log("Server running on port 5000"));