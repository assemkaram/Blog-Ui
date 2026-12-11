import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

function hash(password) {
  return bcrypt.hashSync(password, 10);
}

export function buildSeedData() {
  const users = [
    {
      id: 1,
      name: "Admin",
      email: "admin@blog.com",
      password: hash("Admin123!"),
      role: "admin",
      isBlocked: false,
      bio: "Platform administrator and editor.",
      createdAt: "2026-11-01T08:00:00.000Z",
    },
    {
      id: 2,
      name: "Sara Mostafa",
      email: "sara@example.com",
      password: hash("User123!"),
      role: "user",
      isBlocked: false,
      bio: "Product designer and front-end learner.",
      createdAt: "2026-11-01T08:10:00.000Z",
    },
    {
      id: 3,
      name: "Omar Khaled",
      email: "omar@example.com",
      password: hash("User123!"),
      role: "user",
      isBlocked: false,
      bio: "Backend developer who likes clean APIs.",
      createdAt: "2026-11-01T08:20:00.000Z",
    },
    {
      id: 4,
      name: "Layla Hassan",
      email: "layla@example.com",
      password: hash("User123!"),
      role: "user",
      isBlocked: false,
      bio: "Content writer and accessibility advocate.",
      createdAt: "2026-11-01T08:30:00.000Z",
    },
    {
      id: 5,
      name: "Karim Fathy",
      email: "blocked@example.com",
      password: hash("User123!"),
      role: "user",
      isBlocked: true,
      bio: "Former contributor, currently blocked.",
      createdAt: "2026-11-01T08:40:00.000Z",
    },
  ];

  const posts = [
    {
      id: 1,
      authorId: 2,
      title: "Designing calm interfaces that scale",
      content:
        "A calm interface is not an empty interface. It is a screen that answers the next question before the user has to ask it, then gets out of the way. The trick is to make the hierarchy obvious without adding more decoration.\n\nStart with one primary action per view, keep secondary actions quieter, and let spacing do the grouping work. When the layout survives at 375px, the desktop version usually stays honest as well.",
      createdAt: "2026-11-03T09:15:00.000Z",
    },
    {
      id: 2,
      authorId: 3,
      title: "A practical guide to semantic HTML",
      content:
        "Semantic HTML is cheaper than most accessibility tooling. A button that is actually a button gets keyboard support, focus handling, and the right announcements for free. A div with a click handler gets none of that.\n\nThe same rule applies to headings, landmarks, and form labels. Use the element that describes the job, and reach for ARIA only when no native element fits. Your future self, and every screen reader user, will thank you.",
      createdAt: "2026-11-05T11:30:00.000Z",
    },
    {
      id: 3,
      authorId: 4,
      title: "CSS Grid patterns I use every week",
      content:
        "Most of my layouts are a grid with two or three named areas. Naming the areas keeps the markup readable and makes the responsive changes easier to reason about. I start with the smallest layout and add columns only when the content asks for them.\n\nFor cards, auto-fit with a sensible minimum width removes a lot of media queries. For page shells, a single column with a max-width container is usually enough. The goal is not clever CSS; it is CSS that a teammate can change without fear.",
      createdAt: "2026-11-08T14:00:00.000Z",
    },
    {
      id: 4,
      authorId: 1,
      title: "Writing content that people finish",
      content:
        "People do not read long paragraphs on the web; they scan for the next useful sentence. Short paragraphs, concrete examples, and one idea per section keep the reader moving. If a sentence can be split, split it.\n\nEditing is where most of the quality comes from. Write the draft, remove the throat-clearing, then read it out loud. Anything that sounds like a press release should probably be deleted.",
      createdAt: "2026-11-12T10:20:00.000Z",
    },
    {
      id: 5,
      authorId: 2,
      title: "Accessibility checks before every release",
      content:
        "Before a release I check four things: keyboard navigation, visible focus, form labels, and color contrast. These catch the majority of issues that block real users, and they take less time than a full audit.\n\nI also test with the viewport at 375px and with the browser zoomed to 200%. If the layout still works and nothing is clipped, the page is usually in good shape. Accessibility is a habit, not a one-time checklist.",
      createdAt: "2026-11-17T16:45:00.000Z",
    },
    {
      id: 6,
      authorId: 3,
      title: "From sketch to shipped in one day",
      content:
        "A one-day build works when the scope is honest. I pick one user flow, write the smallest version of the data model, and build the happy path before touching polish. Anything that is not needed for the demo goes on a list instead of into the code.\n\nThe last hour is for testing, not features. Click every route, submit every form, and check the empty states. Shipping something small and working beats shipping something ambitious and broken.",
      createdAt: "2026-11-21T09:05:00.000Z",
    },
  ];

  const comments = [
    {
      id: 1,
      postId: 1,
      authorId: 3,
      content:
        "The point about testing at 375px first is underrated. It forces the hierarchy to be honest.",
      createdAt: "2026-11-04T08:20:00.000Z",
    },
    {
      id: 2,
      postId: 1,
      authorId: 4,
      content:
        "I like the idea of removing secondary actions from the first view. Do you keep them in a menu or move them lower?",
      createdAt: "2026-11-04T10:05:00.000Z",
    },
    {
      id: 3,
      postId: 1,
      authorId: 1,
      content:
        "Moving them lower usually works better for discovery. A menu hides the option entirely.",
      createdAt: "2026-11-04T12:40:00.000Z",
    },
    {
      id: 4,
      postId: 2,
      authorId: 2,
      content:
        "The reminder to use native elements first is the part I keep coming back to.",
      createdAt: "2026-11-06T09:15:00.000Z",
    },
    {
      id: 5,
      postId: 3,
      authorId: 1,
      content:
        "Named grid areas made our page shells much easier to review in code review.",
      createdAt: "2026-11-09T10:00:00.000Z",
    },
    {
      id: 6,
      postId: 3,
      authorId: 4,
      content:
        "Auto-fit plus a minimum width is basically my whole card layout now.",
      createdAt: "2026-11-09T11:30:00.000Z",
    },
    {
      id: 7,
      postId: 5,
      authorId: 3,
      content:
        "Zooming to 200% catches problems that a responsive preview misses completely.",
      createdAt: "2026-11-18T08:10:00.000Z",
    },
    {
      id: 8,
      postId: 5,
      authorId: 4,
      content:
        "Keyboard testing before every release should be non-negotiable.",
      createdAt: "2026-11-18T09:45:00.000Z",
    },
  ];

  const reactions = [
    { postId: 1, userId: 3 },
    { postId: 1, userId: 4 },
    { postId: 2, userId: 2 },
    { postId: 2, userId: 4 },
    { postId: 3, userId: 2 },
    { postId: 3, userId: 3 },
    { postId: 4, userId: 2 },
    { postId: 4, userId: 3 },
    { postId: 5, userId: 1 },
    { postId: 5, userId: 4 },
  ];

  const notifications = [
    {
      id: 1,
      userId: 2,
      type: "like",
      actorId: 3,
      postId: 1,
      isRead: false,
      createdAt: "2026-11-04T08:25:00.000Z",
    },
    {
      id: 2,
      userId: 2,
      type: "comment",
      actorId: 4,
      postId: 1,
      isRead: false,
      createdAt: "2026-11-04T10:10:00.000Z",
    },
    {
      id: 3,
      userId: 2,
      type: "like",
      actorId: 1,
      postId: 5,
      isRead: false,
      createdAt: "2026-11-18T07:50:00.000Z",
    },
    {
      id: 4,
      userId: 2,
      type: "comment",
      actorId: 3,
      postId: 5,
      isRead: true,
      createdAt: "2026-11-18T08:20:00.000Z",
    },
    {
      id: 5,
      userId: 2,
      type: "like",
      actorId: 4,
      postId: 1,
      isRead: true,
      createdAt: "2026-11-04T10:15:00.000Z",
    },
  ];

  return {
    users,
    posts,
    comments,
    reactions,
    notifications,
    counters: {
      userId: 5,
      postId: 6,
      commentId: 8,
      notificationId: 5,
    },
  };
}

function writeSeedFile() {
  const dataDir = path.resolve(currentDir, "..", "data");
  const dbPath = path.join(dataDir, "db.json");

  mkdirSync(dataDir, { recursive: true });
  writeFileSync(dbPath, JSON.stringify(buildSeedData(), null, 2));

  console.log(`Seed complete: ${dbPath}`);
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  writeSeedFile();
}
