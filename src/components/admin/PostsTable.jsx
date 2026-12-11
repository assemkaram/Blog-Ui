import Button from "../ui/Button";

function PostsTable({ posts }) {
  // L4 => View
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-2xl text-sm">
        <thead className="bg-canvas text-xs uppercase tracking-wider text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">
              Title
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Author
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Date
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {posts.map((post) => (
            <tr key={post.title}>
              <td className="px-4 py-3 font-bold text-ink">{post.title}</td>
              <td className="px-4 py-3 text-muted">{post.author}</td>
              <td className="px-4 py-3 text-muted">
                <time>{post.date}</time>
              </td>
              <td className="px-4 py-3">
                <Button size="sm" variant="danger-ghost">
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PostsTable;
