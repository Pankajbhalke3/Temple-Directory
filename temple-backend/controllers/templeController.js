const Temple = require("../models/Temple");

// ADD TEMPLE
exports.addTemple = async (req, res) => {
  try {

    let trustees = [];
    try {
      trustees = req.body.trustees ? JSON.parse(req.body.trustees) : [];
    } catch (err) {
      console.log("Trustees JSON parse failed");
      trustees = [];
    }

    const galleryFiles = req.files?.gallery
      ? req.files.gallery.map(f => `/uploads/${f.filename}`)
      : [];

    const temple = new Temple({
      name: req.body.name,
      location: req.body.location,

      // 🔥 IMPORTANT FIX HERE
      latitude: req.body.latitude
        ? Number(req.body.latitude)
        : null,

      longitude: req.body.longitude
        ? Number(req.body.longitude)
        : null,
      deity: req.body.deity,
      history: req.body.history,
      timings: req.body.timings,
      category: req.body.category,

      abhishekDetails: req.body.abhishekDetails,
      poojaDetails: req.body.poojaDetails,
      bhandaraYatraDetails: req.body.bhandaraYatraDetails,
      bhojanPrasadi: req.body.bhojanPrasadi,

      trustees,

      image: req.files?.image
        ? `/uploads/${req.files.image[0].filename}`
        : "",

      gallery: galleryFiles
    });

    await temple.save();
    res.json(temple);

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


// GET ALL TEMPLES
exports.getAllTemples = async (req, res) => {
  const temples = await Temple.find().sort({ createdAt: -1 });
  res.json(temples);
};

// GET SINGLE TEMPLE BY ID
exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ message: "Temple not found" });
    res.json(temple);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

// DELETE TEMPLE
exports.deleteTemple = async (req, res) => {
  await Temple.findByIdAndDelete(req.params.id);
  res.json({ message: "Temple deleted" });
};

// UPDATE TEMPLE
exports.updateTemple = async (req, res) => {
  try {

    let trustees = [];
    try {
      trustees = req.body.trustees ? JSON.parse(req.body.trustees) : [];
    } catch (err) {
      trustees = [];
    }

    const updateData = {
  ...req.body,
  trustees,
  // 🔥 IMPORTANT FIX
      latitude: req.body.latitude
        ? Number(req.body.latitude)
        : null,

      longitude: req.body.longitude
        ? Number(req.body.longitude)
        : null,
};

    if (req.files?.image) {
      updateData.image = `/uploads/${req.files.image[0].filename}`;
    }

    if (req.files?.gallery) {
      updateData.gallery = req.files.gallery.map(f => `/uploads/${f.filename}`);
    }

    const temple = await Temple.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(temple);

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};
