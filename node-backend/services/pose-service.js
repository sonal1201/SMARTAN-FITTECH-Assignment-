import prisma from "../config/prisma.js";
import imageModel from "../model/image-model.js";
import sendImageToPython from "../utils/sendImage.js";

const processPose = async (file) => {
  if (!file) throw new Error("No file uploaded");

  const pyRes = await sendImageToPython(file);

  if (!pyRes || !pyRes.keypoints) {
    throw new Error("Python did not return valid keypoints");
  }

  const savedImage = await imageModel.create({
    filename: file.originalname,
    contentType: file.mimetype,
    data: file.buffer,
  });

  if (!savedImage || !savedImage._id) {
    throw new Error("Failed to save image in MongoDB");
  }

  const finalData = {
    imageId: savedImage._id.toString(),
    keypoints: pyRes.keypoints,
  };

  console.log("Prisma insert payload:", finalData);

  const pose = await prisma.pose.create({
    data: finalData,
  });

  return pose;
};

const getAllPosesService = async () => {
  return prisma.pose.findMany({});
};

const getPoseByIdService = async (id) => {
  const Numid = parseInt(id);
  const pose = await prisma.pose.findUnique({
    where: {
      id: Numid,
    },
  });

  if (!pose) {
    return null;
  }
  return { pose };
};

const deletePoseService = async (id) => {
  const Numid = parseInt(id);
  const pose = await prisma.pose.delete({ where: { id: Numid } });
  await imageModel.findByIdAndDelete(pose.imageId);
  return true;
};

export {
  processPose,
  getAllPosesService,
  getPoseByIdService,
  deletePoseService,
};
