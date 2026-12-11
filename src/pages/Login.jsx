import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthContext from "../context/AuthContext";
import AuthLayout from "../components/layouts/AuthLayout";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";
import { loginSchema } from "../schemas/authSchema";
import api from "../services/api";
import Alert from "../components/ui/Alert";

function Login() {
  // L1 => Global Data & States
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });
  // L2 => API Calls (GET Request)
  // L3 => Handler
  const onSubmit = async (data) => {
    try {
      const res = await api.post("/auth/login", data);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (error) {
      setError("root", {
        type: "server",
        message: error.response?.data?.message || "Cannot Run Server",
      });
    }
  };
  // L4 => View
  return (
    <AuthLayout>
      <section className="rounded-2xl border border-line bg-surface p-8 shadow-sm max-md:p-6">
        <h1 className="text-2xl font-bold text-ink">Login</h1>
        <p className="mt-0.5 text-sm text-muted">
          Welcome back. Sign in to continue.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 flex flex-col gap-4"
        >
          {errors.root && <Alert>{errors.root.message}</Alert>}
          <FormField
            id="login-email"
            label="Email"
            type="email"
            name="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <FormField
            id="login-password"
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button type="submit" block>
            Login
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          New here?{" "}
          <Link
            to="/register"
            className="font-bold text-primary hover:underline"
          >
            Create account
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}

export default Login;
