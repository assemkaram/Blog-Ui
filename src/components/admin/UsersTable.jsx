import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

function UsersTable({ users }) {
  // L4 => View
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-2xl text-sm">
        <thead className="bg-canvas text-xs uppercase tracking-wider text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">
              Name
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Email
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Role
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Status
            </th>
            <th scope="col" className="px-4 py-3 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {users.map((user) => (
            <tr key={user.email}>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2 font-bold text-ink">
                  <Avatar initials={user.initials} size="sm" />
                  {user.name}
                </div>
              </td>
              <td className="px-4 py-3 text-muted">{user.email}</td>
              <td className="px-4 py-3">
                <Badge variant={user.role === "Admin" ? "primary" : "muted"}>{user.role}</Badge>
              </td>
              <td className="px-4 py-3">
                {user.blocked ? <Badge variant="danger">Blocked</Badge> : <Badge variant="success">Active</Badge>}
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary">
                    {user.blocked ? "Unblock" : "Block"}
                  </Button>
                  <Button size="sm" variant="danger-ghost">
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
