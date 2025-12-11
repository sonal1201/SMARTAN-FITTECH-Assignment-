const express = require("express");
const { poseExtracter } = require("../controllers/pose-controller");

const router = express.Router();

router.use("/extract-pose", poseExtracter);

module.exports = router;
