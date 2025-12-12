/*
  Warnings:

  - The primary key for the `Pose` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Pose` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Pose" DROP CONSTRAINT "Pose_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Pose_pkey" PRIMARY KEY ("id");
