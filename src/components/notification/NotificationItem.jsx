import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";

function NotificationItem({ initials, message, postTitle, time, isRead = false }) {
  // L4 => View
  return (
    <li
      className={
        isRead
          ? "flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
          : "flex items-start gap-3 rounded-2xl border border-line border-l-4 border-l-primary bg-primary-soft p-4"
      }
    >
      <Avatar initials={initials} size="sm" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-sm text-ink">
          <strong>{message}</strong> <span className="font-bold">«{postTitle}»</span>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <time className="text-xs text-muted">{time}</time>
          {!isRead && <Badge variant="primary">Unread</Badge>}
        </div>
      </div>
    </li>
  );
}

export default NotificationItem;
