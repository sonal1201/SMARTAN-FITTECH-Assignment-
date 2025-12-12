/*
  Warnings:

  - The primary key for the `Pose` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "Pose" DROP CONSTRAINT "Pose_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Pose_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Pose_id_seq";
