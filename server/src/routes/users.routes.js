import { Router } from "express";
import { publicUser, save } from "../db.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.put("/me", authRequired, (req, res) => {
  const { name, bio } = req.body || {};
  const trimmedName = typeof name === "string" ? name.trim() : "";

  if (trimmedName.length < 2) {
    return res.status(400).json({ message: "Name must be at least 2 characters" });
  }

  if (bio !== undefined) {
    if (typeof bio !== "string") {
      return res.status(400).json({ message: "Invalid bio" });
    }

    if (bio.length > 200) {
      return res.status(400).json({ message: "Bio must be 200 characters or fewer" });
    }

    req.user.bio = bio.trim();
  }

  req.user.name = trimmedName;
  save();

  return res.status(200).json({ user: publicUser(req.user) });
});

export default router;
