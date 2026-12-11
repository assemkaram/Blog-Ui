import { Link } from "react-router";
import { PencilLine } from "lucide-react";

function AuthLayout({ children }) {
  // L4 => View
  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-page items-center px-4 py-4 max-md:py-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-black text-ink">
            <PencilLine className="size-9 rounded-lg bg-primary p-2 text-white" aria-hidden="true" />
            Blog
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-page px-4 py-10 max-md:py-6">
        <div className="mx-auto max-w-md">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
