const router = require("express").Router();
const controller = require("../controllers/BorrowerController");

router.post("/register", controller.register);

module.exports = router;