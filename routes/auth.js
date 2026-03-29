import express from "express";
import { register, login } from "../controllers/authController.js";
import { validateAuth } from "../middleware/validation.js";
import { asyncHandler } from "../middleware/asyncErrorHandler.js";

const router = express.Router();

router.post("/register", validateAuth, asyncHandler(register));
router.post("/login", validateAuth, asyncHandler(login));

export default router;