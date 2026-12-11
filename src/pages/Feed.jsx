import { useEffect } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import PostCard from "../components/post/PostCard";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts, selectPosts, selectPostsStatus } from "../store/postSlice";
function Feed() {
  // L1 => Data
  const dispatch = useDispatch();
  const posts = useSelector(selectPosts);
  const status = useSelector(selectPostsStatus);

  // L2 => Effects
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPosts());
    }
  }, [dispatch, status]);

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
          <PostCard
            key={post.id}
            id={post.id}
            author={post.author.name}
            initials={post.author.name.slice(0, 2).toUpperCase()}
            date={new Date(post.createdAt).toLocaleDateString()}
            title={post.title}
            excerpt={post.content}
            likes={post.likesCount}
            likedByMe={post.likedByMe}
            comments={post.commentsCount}
          />
        ))}
      </div>
    </section>
  );
}

export default Feed;
