import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSeedData } from "./seed.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export const DATA_DIR = path.resolve(currentDir, "..", "data");
export const DB_PATH = path.join(DATA_DIR, "db.json");

function loadDatabase() {
  if (!existsSync(DB_PATH)) {
    mkdirSync(DATA_DIR, { recursive: true });
    writeFileSync(DB_PATH, JSON.stringify(buildSeedData(), null, 2));
  }

  return JSON.parse(readFileSync(DB_PATH, "utf8"));
}

export const db = loadDatabase();

export function save() {
  writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export function nextId(counterName) {
  db.counters[counterName] = (db.counters[counterName] || 0) + 1;
  return db.counters[counterName];
}

export function findUser(id) {
  return db.users.find((user) => user.id === id);
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isBlocked: user.isBlocked,
    bio: user.bio,
    createdAt: user.createdAt,
  };
}

export function authorSummary(id) {
  const user = findUser(id);
  return { id, name: user ? user.name : "Unknown" };
}

export function postView(post, currentUserId) {
  const likes = db.reactions.filter((reaction) => reaction.postId === post.id);

  return {
    id: post.id,
    title: post.title,
    content: post.content,
    createdAt: post.createdAt,
    author: authorSummary(post.authorId),
    likesCount: likes.length,
    likedByMe: likes.some((reaction) => reaction.userId === currentUserId),
    commentsCount: db.comments.filter((comment) => comment.postId === post.id).length,
  };
}

export function commentView(comment) {
  return {
    id: comment.id,
    postId: comment.postId,
    content: comment.content,
    createdAt: comment.createdAt,
    author: authorSummary(comment.authorId),
  };
}

export function notificationView(notification) {
  const post = db.posts.find((item) => item.id === notification.postId);

  return {
    id: notification.id,
    type: notification.type,
    isRead: notification.isRead,
    createdAt: notification.createdAt,
    actor: authorSummary(notification.actorId),
    post: { id: notification.postId, title: post ? post.title : "Deleted post" },
  };
}

export function createNotification({ userId, type, actorId, postId }) {
  const notification = {
    id: nextId("notificationId"),
    userId,
    type,
    actorId,
    postId,
    isRead: false,
    createdAt: new Date().toISOString(),
  };

  db.notifications.push(notification);
  return notification;
}

export function deletePostCascade(postId) {
  db.posts = db.posts.filter((post) => post.id !== postId);
  db.comments = db.comments.filter((comment) => comment.postId !== postId);
  db.reactions = db.reactions.filter((reaction) => reaction.postId !== postId);
  db.notifications = db.notifications.filter(
    (notification) => notification.postId !== postId,
  );
}

export function deleteUserCascade(userId) {
  const postIds = db.posts
    .filter((post) => post.authorId === userId)
    .map((post) => post.id);

  db.posts = db.posts.filter((post) => post.authorId !== userId);
  db.comments = db.comments.filter(
    (comment) =>
      comment.authorId !== userId && !postIds.includes(comment.postId),
  );
  db.reactions = db.reactions.filter(
    (reaction) =>
      reaction.userId !== userId && !postIds.includes(reaction.postId),
  );
  db.notifications = db.notifications.filter(
    (notification) =>
      notification.userId !== userId &&
      notification.actorId !== userId &&
      !postIds.includes(notification.postId),
  );
  db.users = db.users.filter((user) => user.id !== userId);
}
