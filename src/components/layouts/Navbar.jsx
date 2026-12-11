import { useState, useContext } from "react";
import { useDispatch } from "react-redux";
import authContext from "../../context/AuthContext";
import { Link } from "react-router";
import { PencilLine, LogOut, Menu, X } from "lucide-react";
import { postsCleared } from "../../store/postSlice";
const navLinks = [
  { to: "/", label: "Feed" },
  { to: "/posts/new", label: "New Post" },
  { to: "/notifications", label: "Notifications", badge: 3 },
  { to: "/profile", label: "Profile" },
];
function Navbar() {
  // L1
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(authContext);
  const dispatch = useDispatch();

  // L3 => Handler
  const toggleHandler = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    dispatch(postsCleared());
  };
  // L4 => JSx
  console.log(user.role);
  return (
    <header className="border-b border-line bg-surface">
      <div className="max-w-page mx-auto flex items-center justify-between gap-4 px-4 py-4 max-md:flex-wrap max-md:gap-2 max-md:py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-black text-ink"
        >
          <PencilLine
            className="size-9 rounded-lg bg-primary p-2 text-white"
            aria-hidden="true"
          />
          Blog
        </Link>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={toggleHandler}
          className="hidden rounded-md border border-line p-2 max-md:block"
        >
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
        <nav
          aria-label="Main navigation"
          className={`max-md:w-full ${isOpen ? "" : "max-md:hidden"}`}
        >
          <ul className="flex flex-wrap items-center gap-0.5 text-sm text-muted max-md:w-full max-md:flex-col max-md:items-start max-md:pt-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 font-bold text-muted hover:bg-primary-soft hover:text-primary`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-danger px-1.5 py-0.5 text-xs font-bold leading-none text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
            {user.role === "admin" ? (
              <li key="/admin">
                <Link
                  to="/admin"
                  className={`flex items-center gap-2 rounded-md px-3 py-2 font-bold text-muted hover:bg-primary-soft hover:text-primary`}
                >
                  Admin
                </Link>
              </li>
            ) : (
              ""
            )}
            {user ? (
              <li>
                <span className="px-3 py-2 font-bold text-ink">
                  {user.name}
                </span>
                <Link
                  to="/login"
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-md px-3 py-2 font-bold text-danger hover:bg-danger-soft"
                >
                  Logout
                  <LogOut className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ) : (
              <li>
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-md px-3 py-2 font-bold text-danger hover:bg-danger-soft"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
