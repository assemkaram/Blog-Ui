import { Router } from "express";
import {
  db,
  deleteUserCascade,
  parseId,
  publicUser,
  save,
} from "../db.js";
import { adminOnly, authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.use(adminOnly);

router.get("/users", (req, res) => {
  const users = [...db.users]
    .sort((a, b) => a.id - b.id)
    .map(publicUser);

  return res.status(200).json(users);
});

router.patch("/users/:id/block", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const user = db.users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.role === "admin" || user.id === req.user.id) {
    return res.status(400).json({ message: "Cannot block an admin" });
  }

  user.isBlocked = !user.isBlocked;
  save();

  return res.status(200).json({ user: publicUser(user) });
});

router.delete("/users/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const user = db.users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.role === "admin") {
    return res.status(400).json({ message: "Cannot delete an admin" });
  }

  deleteUserCascade(user.id);
  save();

  return res.status(204).send();
});

export default router;
