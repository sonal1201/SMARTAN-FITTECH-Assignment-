const express = require("express");
const v1Router = require("./routes/extractPose-route");

const app = express();

app.use("/", (req, res) => {
  res.status(200).json({
    message: "Server is Listening",
  });
});

app.use("/v1", v1Router);

app.listen(process.env.PORT, (req, res) => {
  console.log("Server Running on  3001");
});
