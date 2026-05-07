const express = require("express");
const router = express.Router();
const { generatePlan } = require("../controllers/planController");

router.post("/", generatePlan);

module.exports = router;
