import { Link } from "react-router";
import AuthLayout from "../components/layouts/AuthLayout";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";

function Login() {
  // L4 => View
  return (
    <AuthLayout>
      <section className="rounded-2xl border border-line bg-surface p-8 shadow-sm max-md:p-6">
        <h1 className="text-2xl font-bold text-ink">Login</h1>
        <p className="mt-0.5 text-sm text-muted">Welcome back. Sign in to continue.</p>
        <form className="mt-6 flex flex-col gap-4">
          <FormField
            id="login-email"
            label="Email"
            type="email"
            name="email"
            placeholder="you@example.com"
          />
          <FormField
            id="login-password"
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
          />
          <Button type="submit" block>
            Login
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          New here?{" "}
          <Link to="/register" className="font-bold text-primary hover:underline">
            Create account
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}

export default Login;
