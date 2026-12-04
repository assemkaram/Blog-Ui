import { Router } from "express";
import { db, notificationView, parseId, save } from "../db.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);

router.get("/", (req, res) => {
  const notifications = db.notifications
    .filter((notification) => notification.userId === req.user.id)
    .sort((a, b) => {
      if (a.createdAt === b.createdAt) {
        return b.id - a.id;
      }

      return a.createdAt < b.createdAt ? 1 : -1;
    })
    .map(notificationView);

  return res.status(200).json(notifications);
});

router.patch("/:id/read", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const notification = db.notifications.find((item) => item.id === id);

  if (!notification) {
    return res.status(404).json({ message: "Notification not found" });
  }

  if (notification.userId !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  notification.isRead = true;
  save();

  return res.status(200).json(notificationView(notification));
});

export default router;
