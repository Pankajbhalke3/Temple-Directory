require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");
const templeRoutes = require("./routes/templeRoutes");
const faqRoutes = require("./routes/faqRoutes");
const planRoutes = require("./routes/planRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/faq", faqRoutes);
app.use("/api/plan", planRoutes);

// serve uploaded images
app.use("/api/temples", templeRoutes);
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
