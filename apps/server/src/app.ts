import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health Check Route
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "SentinelFlow AI Server is running 🚀",
  });
});

export default app;