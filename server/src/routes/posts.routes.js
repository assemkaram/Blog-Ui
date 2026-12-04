import { Router } from "express";
import {
  commentView,
  createNotification,
  db,
  deletePostCascade,
  nextId,
  parseId,
  postView,
  save,
} from "../db.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);

function sortedPosts() {
  return [...db.posts].sort((a, b) => {
    if (a.createdAt === b.createdAt) {
      return b.id - a.id;
    }

    return a.createdAt < b.createdAt ? 1 : -1;
  });
}

function validatePostBody(body) {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";

  if (title.length < 3) {
    return { error: "Title must be at least 3 characters" };
  }

  if (content.length < 1) {
    return { error: "Content is required" };
  }

  return { title, content };
}

router.get("/", (req, res) => {
  const posts = sortedPosts().map((post) => postView(post, req.user.id));
  return res.status(200).json(posts);
});

router.post("/", (req, res) => {
  const parsed = validatePostBody(req.body);

  if (parsed.error) {
    return res.status(400).json({ message: parsed.error });
  }

  const post = {
    id: nextId("postId"),
    authorId: req.user.id,
    title: parsed.title,
    content: parsed.content,
    createdAt: new Date().toISOString(),
  };

  db.posts.push(post);
  save();

  return res.status(201).json(postView(post, req.user.id));
});

router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const post = db.posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const comments = db.comments
    .filter((comment) => comment.postId === post.id)
    .sort((a, b) => {
      if (a.createdAt === b.createdAt) {
        return a.id - b.id;
      }

      return a.createdAt < b.createdAt ? -1 : 1;
    })
    .map(commentView);

  return res.status(200).json({ ...postView(post, req.user.id), comments });
});

router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const post = db.posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.authorId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const parsed = validatePostBody(req.body);

  if (parsed.error) {
    return res.status(400).json({ message: parsed.error });
  }

  post.title = parsed.title;
  post.content = parsed.content;
  save();

  return res.status(200).json(postView(post, req.user.id));
});

router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const post = db.posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.authorId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  deletePostCascade(post.id);
  save();

  return res.status(204).send();
});

router.post("/:id/comments", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const post = db.posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const content =
    typeof req.body?.content === "string" ? req.body.content.trim() : "";

  if (content.length < 1) {
    return res.status(400).json({ message: "Comment is required" });
  }

  const comment = {
    id: nextId("commentId"),
    postId: post.id,
    authorId: req.user.id,
    content,
    createdAt: new Date().toISOString(),
  };

  db.comments.push(comment);

  if (post.authorId !== req.user.id) {
    createNotification({
      userId: post.authorId,
      type: "comment",
      actorId: req.user.id,
      postId: post.id,
    });
  }

  save();

  return res.status(201).json(commentView(comment));
});

router.post("/:id/like", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const post = db.posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const index = db.reactions.findIndex(
    (reaction) => reaction.postId === post.id && reaction.userId === req.user.id,
  );

  let liked;

  if (index === -1) {
    db.reactions.push({ postId: post.id, userId: req.user.id });
    liked = true;

    const alreadyNotified = db.notifications.some(
      (notification) =>
        notification.type === "like" &&
        notification.actorId === req.user.id &&
        notification.postId === post.id,
    );

    if (post.authorId !== req.user.id && !alreadyNotified) {
      createNotification({
        userId: post.authorId,
        type: "like",
        actorId: req.user.id,
        postId: post.id,
      });
    }
  } else {
    db.reactions.splice(index, 1);
    liked = false;
  }

  save();

  const likesCount = db.reactions.filter(
    (reaction) => reaction.postId === post.id,
  ).length;

  return res.status(200).json({ liked, likesCount });
});

export default router;
