const mongoose = require("mongoose");

const templeSchema = new mongoose.Schema({
  name: String,
  location: String,
  latitude: {
  type: Number,
  required: false
},
longitude: {
  type: Number,
  required: false
},

  deity: String,
  history: String,
  timings: String,
  category: String,

  abhishekDetails: String,
  poojaDetails: String,
  bhandaraYatraDetails: String,
  bhojanPrasadi: String,

  trustees: [
    {
      name: String,
      position: String,
      contact: String
    }
  ],

  image: String,
  gallery: [String]
}, { timestamps: true });

module.exports = mongoose.model("Temple", templeSchema);
