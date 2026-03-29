import { registerUser, loginUser } from "../services/authService.js";

export const register = async (req, res) => {
  const { username, password } = req.body;

  const user = await registerUser(username, password);
  res.json({ message: "User registered", userId: user.id });
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  const token = await loginUser(username, password);
  res.json({ token });
};