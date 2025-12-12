import express from "express";
import apiRouter from "./routes/pose-route.js";
import connectMongo from "./config/mongo.js";

const app = express();

connectMongo();

// app.get("/", (req, res) => {
//   res.status(200).json({
//     message: "Server is Listening",
//   });
// });

app.use("/api", apiRouter);

app.listen(3001, (req, res) => {
  console.log("Server Running on  3001");
});

import "./cron/zip-cron.js";
