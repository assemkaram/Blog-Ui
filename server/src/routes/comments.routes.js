import { Router } from "express";
import { db, parseId, save } from "../db.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.delete("/:id", authRequired, (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const comment = db.comments.find((item) => item.id === id);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  if (comment.authorId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  db.comments = db.comments.filter((item) => item.id !== id);
  save();

  return res.status(204).send();
});

export default router;
