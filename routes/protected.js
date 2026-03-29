import express from "express";
import { dashboard } from "../controllers/protectedController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, dashboard);

export default router;