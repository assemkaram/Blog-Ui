import { Link } from "react-router";

function NotFound() {
  // L4 => View
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-3 bg-canvas px-4 text-center">
      <p className="text-8xl font-bold leading-none text-primary">404</p>
      <h1 className="text-2xl font-bold text-ink">Page not found</h1>
      <p className="max-w-lg text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-strong"
      >
        Back to feed
      </Link>
    </section>
  );
}

export default NotFound;
