import { Link } from "react-router";
import { Pencil } from "lucide-react";
import Avatar from "../components/ui/Avatar";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";

function Profile() {
  // L4 => View
  return (
    <section className="flex flex-col gap-8">
      <section className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-8 text-left shadow-sm max-md:flex-col max-md:p-6 max-md:text-center">
        <Avatar initials="SM" size="lg" />
        <div className="flex flex-1 flex-col items-start gap-1 max-md:items-center">
          <h1 className="text-2xl font-bold leading-tight text-ink">Sara Mostafa</h1>
          <p className="text-sm text-muted">sara.mostafa@example.com</p>
          <p className="max-w-xl text-sm text-muted">
            Product designer and front-end learner. I write about calm interfaces, semantic HTML,
            and building things that last.
          </p>
        </div>
        <Link
          to="#edit-profile"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-primary hover:text-primary"
        >
          <Pencil className="size-4" aria-hidden="true" />
          Edit profile
        </Link>
      </section>

      <section id="edit-profile" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-ink">Edit profile</h2>
          <p className="text-sm text-muted">Update your name and bio.</p>
        </div>
        <form className="flex w-full max-w-2xl flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm max-md:p-5">
          <FormField id="profile-name" label="Name" name="name" placeholder="Your full name" />
          <FormField
            id="profile-bio"
            label="Bio"
            name="bio"
            placeholder="Tell readers a little about yourself"
            as="textarea"
          />
          <div className="flex flex-wrap gap-2 pt-1">
            <Button type="submit">Save</Button>
            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-primary hover:text-primary"
            >
              Cancel
            </Link>
          </div>
        </form>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-ink">My posts</h2>
        {/* My posts list: PostCard goes here after Posts (session 3) */}
      </section>
    </section>
  );
}

export default Profile;
