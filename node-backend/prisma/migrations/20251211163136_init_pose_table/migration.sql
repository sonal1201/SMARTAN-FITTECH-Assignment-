-- CreateTable
CREATE TABLE "Pose" (
    "id" SERIAL NOT NULL,
    "imageId" TEXT NOT NULL,
    "keypoints" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pose_pkey" PRIMARY KEY ("id")
);
