import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import analyzeRoute from "./routes/analyzeRoute.js";
import authRoute from "./routes/authRoute.js";
import urlRoute from "./routes/urlRoute.js";


dotenv.config();

const app = express();

connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FraudLens AI Backend Running",
  });
});

app.use("/api/analyze", analyzeRoute);
app.use("/api/auth", authRoute);
app.use("/api/url", urlRoute);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on http://localhost:${PORT}`
  );
});