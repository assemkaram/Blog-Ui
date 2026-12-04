import { Link } from "react-router";
import { Heart, MessageCircle, Pencil, Trash2 } from "lucide-react";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import FormField from "../components/ui/FormField";
import CommentItem from "../components/post/CommentItem";

function PostDetails() {
  // L1 => Data
  const comments = [
    {
      author: "Omar Khaled",
      initials: "OK",
      time: "2 hours ago",
      content:
        "The point about testing at 375px first is underrated. It forces the hierarchy to be honest.",
    },
    {
      author: "Layla Hassan",
      initials: "LH",
      time: "5 hours ago",
      content:
        "I like the idea of removing secondary actions from the first view. Do you keep them in a menu or move them lower?",
    },
    {
      author: "Youssef Adel",
      initials: "YA",
      time: "1 day ago",
      content:
        "The typography notes are useful. A comfortable measure makes a bigger difference than another font.",
    },
    {
      author: "Nour Ibrahim",
      initials: "NI",
      time: "2 days ago",
      content:
        "Saved this as a checklist for my next layout. Fewer choices really does make the page feel calmer.",
    },
  ];

  // L4 => View
  return (
    <section className="flex flex-col gap-8">
      <article className="mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-2xl border border-line bg-surface p-8 shadow-sm max-md:p-5">
        <header className="flex items-center justify-between gap-3 border-b border-line pb-4 max-md:flex-col max-md:items-start">
          <div className="flex items-center gap-3">
            <Avatar initials="SM" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-ink">Sara Mostafa</span>
              <time className="text-sm text-muted">Nov 28, 2026</time>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 max-md:w-full">
            <Link
              to="/posts/1/edit"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:border-primary hover:text-primary"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </Link>
            <Button variant="danger" size="sm">
              <Trash2 className="size-4" aria-hidden="true" />
              Delete
            </Button>
          </div>
        </header>

        <h1 className="text-4xl font-bold text-ink max-lg:text-3xl max-md:text-2xl">
          Designing calm interfaces that scale
        </h1>

        <div className="flex flex-col gap-4 text-ink">
          <p>
            Calm interfaces are not empty interfaces. They are deliberate: fewer
            competing actions, a clear hierarchy, and enough breathing room for
            the content to lead the way.
          </p>
          <p>
            Every screen has a job. When everything on the screen asks for
            attention at the same volume, nothing gets heard. Calm design turns
            the volume down on the frame so the content can speak.
          </p>
          <p>
            A page with one clear action feels faster than a page with five
            equal ones. Remove secondary actions from the first view and give
            the primary action a single, obvious place.
          </p>
        </div>

        <footer className="flex flex-wrap gap-2 border-t border-line pt-4">
          <button
            type="button"
            aria-label="Unlike this post (24 likes)"
            className="flex items-center gap-1.5 rounded-full bg-danger-soft px-3 py-1.5 text-sm font-bold text-danger"
          >
            <Heart className="size-4" aria-hidden="true" fill="currentColor" />
            24
          </button>
          <button
            type="button"
            aria-label="View 4 comments"
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-muted hover:bg-canvas hover:text-ink"
          >
            <MessageCircle className="size-4" aria-hidden="true" />4
          </button>
        </footer>
      </article>

      <section className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <h2 className="text-xl font-bold text-ink">Comments (4)</h2>
        <form className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-sm max-md:p-4">
          <FormField
            id="comment-body"
            label="Add a comment"
            name="comment"
            placeholder="Share your thoughts..."
            as="textarea"
          />
          <div className="flex justify-end">
            <Button type="submit">Comment</Button>
          </div>
        </form>
        <ul className="flex flex-col gap-3">
          {comments.map((comment) => (
            <CommentItem
              key={comment.author}
              author={comment.author}
              initials={comment.initials}
              time={comment.time}
              content={comment.content}
            />
          ))}
        </ul>
      </section>
    </section>
  );
}

export default PostDetails;
