const express = require("express");
const router = express.Router();
const faqController = require("../controllers/faqController");

router.post("/ask", faqController.askQuestion);
router.post("/", faqController.addFaq);
router.get("/", faqController.getAllFaqs);

module.exports = router;
