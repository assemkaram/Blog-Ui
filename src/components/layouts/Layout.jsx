import { Outlet } from "react-router";

function Layout() {
  return (
    <>
      <header className="border-b border-gray-200 p-4">Navbar</header>
      <main className="max-w-page mx-auto px-4 py-10">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
