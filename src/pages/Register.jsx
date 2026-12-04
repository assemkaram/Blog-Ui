import { Link } from "react-router";
import AuthLayout from "../components/layouts/AuthLayout";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";

function Register() {
  // L4 => View
  return (
    <AuthLayout>
      <section className="rounded-2xl border border-line bg-surface p-8 shadow-sm max-md:p-6">
        <h1 className="text-2xl font-bold text-ink">Create account</h1>
        <p className="mt-0.5 text-sm text-muted">Join the blog and start sharing your ideas.</p>
        <form className="mt-6 flex flex-col gap-4">
          <FormField
            id="register-name"
            label="Name"
            name="name"
            placeholder="Your full name"
          />
          <FormField
            id="register-email"
            label="Email"
            type="email"
            name="email"
            placeholder="you@example.com"
          />
          <FormField
            id="register-password"
            label="Password"
            type="password"
            name="password"
            placeholder="Create a password"
            hint="Use at least 8 characters."
          />
          <FormField
            id="register-confirm"
            label="Confirm password"
            type="password"
            name="confirm-password"
            placeholder="Repeat your password"
          />
          <Button type="submit" block>
            Register
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Login
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}

export default Register;
