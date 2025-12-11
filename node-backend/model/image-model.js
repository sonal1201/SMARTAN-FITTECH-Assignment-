import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
  filename: String,
  contentType: String,
  data: Buffer,
  createdAt: { type: Date, default: Date.now },
});

const imageModel = mongoose.model("Image", ImageSchema);

export default imageModel;
