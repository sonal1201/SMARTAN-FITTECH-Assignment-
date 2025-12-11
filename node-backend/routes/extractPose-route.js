import express from "express";
import { poseExtracter } from "../controllers/pose-controller.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.use("/extract-pose", upload, poseExtracter);

export default router;
