import express from "express";
import {
  deletePose,
  getAllPose,
  getPoseById,
  poseExtracter,
} from "../controllers/pose-controller.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.use("/extract-pose", upload, poseExtracter);
router.get("/poses", getAllPose);
router.get("/poses/:id", getPoseById);
router.delete("/poses/:id", deletePose);

export default router;
