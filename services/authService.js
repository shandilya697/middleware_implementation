import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByUsername } from "../models/User.js";
import { JWT_SECRET } from "../config/constants.js";
import { AppError } from "../utils/errors.js";

export const registerUser = async (username, password) => {
  const existing = findUserByUsername(username);
  if (existing) throw new AppError("User already exists", 400);

  const hashed = await bcrypt.hash(password, 10);
  return createUser(username, hashed);
};

export const loginUser = async (username, password) => {
  const user = findUserByUsername(username);
  if (!user) throw new AppError("User not found", 404);

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new AppError("Invalid password", 401);

  return jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1h" });
};