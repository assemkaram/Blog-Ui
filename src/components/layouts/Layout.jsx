import { Outlet } from "react-router";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <main className="max-w-page mx-auto px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
