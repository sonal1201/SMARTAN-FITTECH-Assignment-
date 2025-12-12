import {
  processPose,
  getAllPosesService,
  getPoseByIdService,
  deletePoseService,
} from "../services/pose-service.js";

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

async function getAllPose(req, res) {
  const poses = await getAllPosesService();
  res.status(200).json({
    poses,
  });
}

async function getPoseById(req, res) {
  const data = await getPoseByIdService(req.params.id);

  if (!data) return res.status(404).json({ error: "Not found" });
  res.json(data);
}

async function deletePose(req, res) {
  await deletePoseService(req.params.id);
  res.json({ message: "Deleted" });
}

export { poseExtracter, getAllPose, getPoseById, deletePose };
