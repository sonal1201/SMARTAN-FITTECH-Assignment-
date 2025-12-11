const mongoose = require("mongoose");

const ImageSchema = new mongoose.Schema({
  filename: String,
  contentType: String,
  data: Buffer,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Image", ImageSchema);
