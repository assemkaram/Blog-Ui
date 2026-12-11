import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { db } from "../db.js";

export function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  let payload;

  try {
    payload = jwt.verify(token, config.jwtSecret);
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = db.users.find((item) => item.id === payload.id);

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (user.isBlocked) {
    return res.status(403).json({ message: "Account blocked" });
  }

  req.user = user;
  return next();
}

export function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  return next();
}
