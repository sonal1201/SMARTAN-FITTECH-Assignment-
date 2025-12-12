import fs from "fs";
import archiver from "archiver";
import prisma from "../config/prisma.js";
import imageModel from "../model/image-model.js";

export async function createDailyZip() {
  const date = new Date().toISOString().split("T")[0];
  const zipPath = `./backups/backup-${date}.zip`;

  if (!fs.existsSync("./backups")) {
    fs.mkdirSync("./backups");
  }

  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip");

  archive.pipe(output);

  const poses = await prisma.pose.findMany();
  archive.append(JSON.stringify(poses, null, 2), { name: "poses.json" });
  const images = await imageModel.find({});

  for (const img of images) {
    archive.append(img.data, { name: `images/${img.filename}` });
  }

  await archive.finalize();

  return zipPath;
}
