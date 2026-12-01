import { Outlet } from "react-router";
import NavBar from "./NavBar";

function Layout() {
  return (
    <>
        <NavBar />
      <main className="max-w-page mx-auto px-4 py-10">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
