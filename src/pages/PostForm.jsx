import { Link } from "react-router";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";

function PostForm() {
  // L4 => View
  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-4xl font-bold text-ink max-lg:text-3xl max-md:text-2xl">New Post</h1>
        <p className="text-sm text-muted">This form is used for both creating and editing a post.</p>
      </header>
      <form className="mx-auto flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-surface p-8 shadow-sm max-md:p-6">
        <FormField
          id="post-title"
          label="Title"
          name="title"
          placeholder="Give your post a clear title"
          hint="A short, specific title works best."
        />
        <FormField
          id="post-content"
          label="Content"
          name="content"
          placeholder="Write your post here..."
          hint="Plain text only. Keep paragraphs short and readable."
          as="textarea"
        />
        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="submit">Publish</Button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-primary hover:text-primary"
          >
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}

export default PostForm;
