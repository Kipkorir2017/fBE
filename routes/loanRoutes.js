const router = require("express").Router();
const ctrl = require("../controllers/LoanController");
const auth = require("../middleware/authMiddleware");

router.post("/apply", auth, ctrl.applyLoan);
router.post("/approve/:id", ctrl.approveLoan);
router.get("/dashboard", ctrl.dashboard);

module.exports = router;