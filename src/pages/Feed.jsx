import { Link } from "react-router";
import { Plus } from "lucide-react";
import PostCard from "../components/post/PostCard";

function Feed() {
  // L1 => Data
  const posts = [
    {
      id: 1,
      author: "Sara Mostafa",
      initials: "SM",
      date: "Nov 28, 2026",
      title: "Designing calm interfaces that scale",
      excerpt:
        "Calm interfaces are not empty interfaces. They are deliberate: fewer competing actions, a clear hierarchy, and enough breathing room for the content to lead.",
      likes: 24,
      comments: 5,
    },
    {
      id: 2,
      author: "Omar Khaled",
      initials: "OK",
      date: "Nov 27, 2026",
      title: "A practical guide to semantic HTML",
      excerpt:
        "Semantic HTML is not decoration. It gives structure to screen readers, search engines, and the next developer who opens the file.",
      likes: 18,
      comments: 3,
    },
    {
      id: 3,
      author: "Layla Hassan",
      initials: "LH",
      date: "Nov 26, 2026",
      title: "CSS Grid patterns I use every week",
      excerpt:
        "A small set of grid patterns covers most layouts. Learn how tracks, gaps, and auto-fit behave and you can stop reaching for new tools.",
      likes: 31,
      comments: 7,
    },
    {
      id: 4,
      author: "Youssef Adel",
      initials: "YA",
      date: "Nov 24, 2026",
      title: "Writing content that people finish",
      excerpt:
        "People finish writing that respects their time. Short paragraphs, concrete examples, and a clear ending do more than clever headlines.",
      likes: 12,
      comments: 2,
    },
    {
      id: 5,
      author: "Nour Ibrahim",
      initials: "NI",
      date: "Nov 22, 2026",
      title: "Accessibility checks before every release",
      excerpt:
        "Accessibility is cheaper when it is part of the routine. These are the checks I run before every release, from focus states to form labels.",
      likes: 27,
      comments: 9,
    },
    {
      id: 6,
      author: "Karim Fathy",
      initials: "KF",
      date: "Nov 20, 2026",
      title: "From sketch to shipped in one day",
      excerpt:
        "A simple sketch, a short content outline, and a clean HTML file can take a post from idea to published in a single afternoon.",
      likes: 9,
      comments: 1,
    },
  ];

  // L4 => View
  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-bold text-ink max-lg:text-3xl max-md:text-2xl">
            Latest posts
          </h1>
          <p className="text-sm text-muted">Fresh ideas from the community.</p>
        </div>
        <Link
          to="/posts/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-strong"
        >
          <Plus className="size-4" aria-hidden="true" />
          New Post
        </Link>
      </header>

      <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </section>
  );
}

export default Feed;
