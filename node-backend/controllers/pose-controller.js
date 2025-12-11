import { processPose } from "../services/pose-service.js";

async function poseExtracter(req, res) {
  try {
    const pose = await processPose(req.file);
    res.status(200).json({
      sucess: true,
      message: "Pose stored",
      pose,
    });
  } catch (error) {
    console.error(error.response?.data || error);
    res.status(500).json({ error: "Pose extraction failed" });
  }
}

export { poseExtracter };
