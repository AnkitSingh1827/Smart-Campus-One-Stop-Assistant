const TYPE_ICONS = {
  "Complaint Update": "📝",
  "Announcement": "📢",
  "Event Registration": "📅",
  "Event Reminder": "⏰",
  "Important Notice": "⚠️",
};

function NotificationCard({ notification, onMarkAsRead }) {
  const icon = TYPE_ICONS[notification.type] || "🔔";

  return (
    <div
      className={`notification-card hover-lift ${notification.read ? "" : "unread"}`}
      onClick={() => !notification.read && onMarkAsRead(notification.id)}
      role="button"
      tabIndex={0}
      title={notification.read ? "Notification read" : "Click to mark as read"}
    >
      {!notification.read && <span className="unread-dot"></span>}

      <span className="notification-icon">{icon}</span>

      <div className="notification-body">
        <p className="notification-message">{notification.message}</p>
        <div className="announcement-meta">
          <span className="tag">{notification.type}</span>
          <span>📅 {notification.date}</span>
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;