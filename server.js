import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import protectedRoutes from "./routes/protected.js";
import { loggingMiddleware } from "./middleware/logging.js";
import { PORT } from "./config/constants.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(loggingMiddleware);

app.get("/", (req, res) => {
  res.send("Server running");
});

app.use("/auth", authRoutes);
app.use("/api", protectedRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});