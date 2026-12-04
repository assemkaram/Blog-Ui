import UsersTable from "../components/admin/UsersTable";
import PostsTable from "../components/admin/PostsTable";

function Admin() {
  // L1 => Data
  const stats = [
    { label: "Users", value: "128" },
    { label: "Posts", value: "342" },
    { label: "Blocked", value: "4", danger: true },
  ];
  const users = [
    {
      name: "Sara Mostafa",
      email: "sara.mostafa@example.com",
      role: "User",
      initials: "SM",
      blocked: false,
    },
    {
      name: "Omar Khaled",
      email: "omar.khaled@example.com",
      role: "User",
      initials: "OK",
      blocked: false,
    },
    {
      name: "Layla Hassan",
      email: "layla.hassan@example.com",
      role: "Admin",
      initials: "LH",
      blocked: false,
    },
    {
      name: "Youssef Adel",
      email: "youssef.adel@example.com",
      role: "User",
      initials: "YA",
      blocked: false,
    },
    {
      name: "Nour Ibrahim",
      email: "nour.ibrahim@example.com",
      role: "User",
      initials: "NI",
      blocked: true,
    },
    {
      name: "Karim Fathy",
      email: "karim.fathy@example.com",
      role: "User",
      initials: "KF",
      blocked: false,
    },
  ];
  const posts = [
    { title: "Designing calm interfaces that scale", author: "Sara Mostafa", date: "Nov 28, 2026" },
    { title: "A practical guide to semantic HTML", author: "Omar Khaled", date: "Nov 27, 2026" },
    { title: "CSS Grid patterns I use every week", author: "Layla Hassan", date: "Nov 26, 2026" },
    {
      title: "Accessibility checks before every release",
      author: "Nour Ibrahim",
      date: "Nov 22, 2026",
    },
  ];

  // L4 => View
  return (
    <section className="flex flex-col gap-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-4xl font-bold text-ink max-lg:text-3xl max-md:text-2xl">Admin dashboard</h1>
        <p className="text-sm text-muted">Manage users and posts across the blog.</p>
      </header>

      <section aria-label="Overview" className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
          >
            <p className="text-sm font-bold text-muted">{stat.label}</p>
            <p
              className={
                stat.danger
                  ? "mt-1 text-3xl font-bold text-danger"
                  : "mt-1 text-3xl font-bold text-ink"
              }
            >
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-ink">Users</h2>
          <p className="text-sm text-muted">6 recent accounts.</p>
        </div>
        <UsersTable users={users} />
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-ink">Posts</h2>
          <p className="text-sm text-muted">4 recent posts.</p>
        </div>
        <PostsTable posts={posts} />
      </section>
    </section>
  );
}

export default Admin;
