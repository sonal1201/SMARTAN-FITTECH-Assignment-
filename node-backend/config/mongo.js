import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB Error:", err);
  }
};

export default connectMongo;
