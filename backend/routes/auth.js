import express from "express";
import bcrypt from "bcryptjs";
import { db } from "../utils/database.js";
import { generateToken, generateRefreshToken, verifyToken } from "../utils/jwt.js";

const router = express.Router();

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ detail: "Email and password required" });
  }

  try {
    const user = db.findUserByEmail(email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ detail: "Invalid credentials" });
    }

    const access_token = generateToken(user.id, user.username);
    const refresh_token = generateRefreshToken(user.id);

    res.json({
      access_token,
      refresh_token,
      username: user.username,
      email: user.email,
      id: user.id,
    });
  } catch (error) {
    res.status(500).json({ detail: "Login failed" });
  }
});

// Signup
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ detail: "Username, email, and password required" });
  }

  try {
    const existingUser = db.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ detail: "Email already registered" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = db.createUser(username, email, hashedPassword);

    const access_token = generateToken(user.id, user.username);
    const refresh_token = generateRefreshToken(user.id);

    res.status(201).json({
      access_token,
      refresh_token,
      username: user.username,
      email: user.email,
      id: user.id,
    });
  } catch (error) {
    res.status(500).json({ detail: "Signup failed" });
  }
});

// Refresh token
router.post("/refresh", (req, res) => {
  const { refresh_token } = req.body;

  if (!refresh_token) {
    return res.status(400).json({ detail: "Refresh token required" });
  }

  try {
    const decoded = verifyToken(refresh_token);
    if (!decoded) {
      return res.status(401).json({ detail: "Invalid refresh token" });
    }

    const user = db.findUserById(decoded.userId);
    const access_token = generateToken(user.id, user.username);

    res.json({ access_token });
  } catch (error) {
    res.status(401).json({ detail: "Invalid refresh token" });
  }
});

export default router;
