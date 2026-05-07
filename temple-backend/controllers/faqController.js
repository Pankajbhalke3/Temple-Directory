const Faq = require("../models/Faq");

// Add default FAQs (run once)
exports.addFaq = async (req, res) => {
  const faq = new Faq(req.body);
  await faq.save();
  res.json(faq);
};

// Get answer by question
exports.askQuestion = async (req, res) => {
  const { question } = req.body;

  const faq = await Faq.findOne({
    question: { $regex: question, $options: "i" }
  });

  if (faq) {
    res.json({ answer: faq.answer });
  } else {
    res.json({
      answer: "Sorry, I could not find an answer. Please visit the temple office for more information."
    });
  }
};

// Get all FAQs (optional)
exports.getAllFaqs = async (req, res) => {
  const faqs = await Faq.find();
  res.json(faqs);
};
