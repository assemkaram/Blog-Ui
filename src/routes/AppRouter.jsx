import { BrowserRouter, Routes, Route } from "react-router";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Feed from "../pages/Feed";
import PostForm from "../pages/PostForm";
import PostDetails from "../pages/PostDetails";
import Profile from "../pages/Profile";
import Notifications from "../pages/Notifications";
import Admin from "../pages/Admin";
import NotFound from "../pages/NotFound";
import Layout from "../components/layouts/Layout";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout />}>
          <Route element={<ProtectedRoute />}>
            <Route index element={<Feed />} />
            <Route path="/posts/new" element={<PostForm />} />
            <Route path="/posts/:id/edit" element={<PostForm />} />
            <Route path="/posts/:id" element={<PostDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<Admin />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
