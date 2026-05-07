const express = require("express");
const router = express.Router();
const multer = require("multer");
const templeController = require("../controllers/templeController");

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// CREATE TEMPLE
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "gallery", maxCount: 50 }
  ]),
  templeController.addTemple
);

// GET ALL TEMPLES
router.get("/", templeController.getAllTemples);

// GET SINGLE TEMPLE
router.get("/:id", templeController.getTempleById);

// UPDATE TEMPLE
router.put(
  "/:id",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "gallery", maxCount: 50 }
  ]),
  templeController.updateTemple
);

// DELETE TEMPLE
router.delete("/:id", templeController.deleteTemple);

module.exports = router;
