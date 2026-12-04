import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { db, nextId, publicUser, save } from "../db.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/register", (req, res) => {
  const { name, email, password } = req.body || {};
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (trimmedName.length < 2) {
    return res.status(400).json({ message: "Name must be at least 2 characters" });
  }

  if (!isValidEmail(normalizedEmail)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const existing = db.users.find((user) => user.email === normalizedEmail);

  if (existing) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const user = {
    id: nextId("userId"),
    name: trimmedName,
    email: normalizedEmail,
    password: bcrypt.hashSync(password, 10),
    role: "user",
    isBlocked: false,
    bio: "",
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  save();

  return res.status(201).json({ user: publicUser(user) });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const user = db.users.find((item) => item.email === normalizedEmail);

  if (!user || typeof password !== "string" || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  if (user.isBlocked) {
    return res.status(403).json({ message: "Account blocked" });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: "1d",
  });

  return res.status(200).json({ user: publicUser(user), token });
});

router.get("/me", authRequired, (req, res) => {
  return res.status(200).json({ user: publicUser(req.user) });
});

export default router;
