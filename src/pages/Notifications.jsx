import NotificationItem from "../components/notification/NotificationItem";

function Notifications() {
  // L1 => Data
  const notifications = [
    {
      initials: "SM",
      message: "Sara liked your post",
      postTitle: "Designing calm interfaces that scale",
      time: "5 minutes ago",
      isRead: false,
    },
    {
      initials: "OK",
      message: "Omar commented on your post",
      postTitle: "A practical guide to semantic HTML",
      time: "40 minutes ago",
      isRead: false,
    },
    {
      initials: "LH",
      message: "Layla liked your post",
      postTitle: "CSS Grid patterns I use every week",
      time: "2 hours ago",
      isRead: false,
    },
    {
      initials: "NI",
      message: "Nour commented on your post",
      postTitle: "Accessibility checks before every release",
      time: "1 day ago",
      isRead: true,
    },
    {
      initials: "KF",
      message: "Karim liked your post",
      postTitle: "Writing content that people finish",
      time: "2 days ago",
      isRead: true,
    },
    {
      initials: "SM",
      message: "Sara commented on your post",
      postTitle: "From sketch to shipped in one day",
      time: "3 days ago",
      isRead: true,
    },
  ];

  // L4 => View
  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-4xl font-bold text-ink max-lg:text-3xl max-md:text-2xl">Notifications</h1>
        <p className="text-sm text-muted">3 unread notifications.</p>
      </header>
      <section aria-label="Notification list">
        <ul className="flex flex-col gap-2">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.postTitle}
              initials={notification.initials}
              message={notification.message}
              postTitle={notification.postTitle}
              time={notification.time}
              isRead={notification.isRead}
            />
          ))}
        </ul>
      </section>
    </section>
  );
}

export default Notifications;
