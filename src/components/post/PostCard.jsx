import { Link } from "react-router";
import { Heart, MessageCircle } from "lucide-react";
import Avatar from "../ui/Avatar";
// import styles from "./PostCard.module.css";
import { useDispatch } from "react-redux";
import { toggleLike } from "../../store/postSlice";

function PostCard({
  id,
  author,
  initials,
  date,
  title,
  excerpt,
  likes,
  likedByMe,
  comments,
}) {
  // L1 => Data
  const dispatch = useDispatch();
  const liked = likedByMe;

  // L3 => Logic
  const handleLike = () => {
    dispatch(toggleLike(id));
  };

  const likesCount = likes;
  const likesLabel = `${likesCount} ${likesCount === 1 ? "like" : "likes"}`;
  const commentsLabel = `${comments} ${comments === 1 ? "comment" : "comments"}`;

  // L4 => View
  // console.log(styles);
  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl border bg-surface p-5 shadow-sm ${
        liked ? "border-primary" : "border-line"
      }`}
    >
      <header className="flex items-center gap-2">
        <Avatar initials={initials} size="sm" />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-ink">{author}</span>
          <time className="text-xs text-muted">{date}</time>
        </div>
      </header>

      <h2 className="text-lg font-bold leading-tight">
        <Link to={`/posts/${id}`} className="text-ink hover:text-primary">
          {title}
        </Link>
      </h2>

      <p className="excerpt line-clamp-3 text-sm text-muted">{excerpt}</p>
      {/* <p className={`${styles.excerpt} line-clamp-3 text-sm text-muted`}>
        {excerpt}
      </p> */}

      <footer className="mt-auto flex flex-wrap gap-2 border-t border-line pt-3">
        <button
          type="button"
          aria-pressed={liked}
          aria-label={`${liked ? "Unlike" : "Like"} this post (${likesLabel})`}
          onClick={handleLike}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${
            liked
              ? "bg-danger-soft text-danger"
              : "text-muted hover:bg-canvas hover:text-ink"
          }`}
        >
          <Heart
            className="size-4"
            aria-hidden="true"
            fill={liked ? "currentColor" : "none"}
          />
          {likesCount}
        </button>

        <Link
          to={`/posts/${id}`}
          aria-label={`View ${commentsLabel}`}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted hover:bg-canvas hover:text-ink"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {comments}
        </Link>
      </footer>
    </article>
  );
}

export default PostCard;
