import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "express-async-errors";
import authRoutes from "./routes/auth.js";
import githubRoutes from "./routes/github.js";
import leetcodeRoutes from "./routes/leetcode.js";
import skillGapRoutes from "./routes/skillGap.js";
import roadmapRoutes from "./routes/roadmap.js";
import chatRoutes from "./routes/chat.js";
import resumeRoutes from "./routes/resume.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/skill-gap", skillGapRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/resume", resumeRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Backend is running!" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
    detail: process.env.NODE_ENV === "development" ? err : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
