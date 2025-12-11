import prisma from "../config/prisma.js";
import imageModel from "../model/image-model.js";
import sendImageToPython from "../utils/sendImage.js";

const processPose = async (file) => {
  const pyRes = await sendImageToPython(file);

  const savedImage = await imageModel.create({
    filename: file.originalname,
    contentType: file.mimetype,
    data: file.buffer,
  });

  const pose = await prisma.pose.create({
    data: {
      imageId: savedImage._id.toString(),
      keypoints: pyRes.keypoints,
    },
  });

  return pose;
};

export { processPose };
