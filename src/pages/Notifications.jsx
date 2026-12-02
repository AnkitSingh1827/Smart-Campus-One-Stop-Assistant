import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import { loadData, saveData } from "../utils/storage.js";
import seedNotifications from "../data/notifications.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import NotificationCard from "../components/NotificationCard.jsx";

const STORAGE_KEY = "campusNotifications";

function Notifications() {
  const [notifications, setNotifications] = useState(() =>
    loadData(STORAGE_KEY, seedNotifications)
  );

  const persist = (updated) => {
    setNotifications(updated);
    saveData(STORAGE_KEY, updated);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Newest first
  const sorted = [...notifications].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const handleMarkAsRead = (id) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    persist(updated);
  };

  const handleMarkAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    persist(updated);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Notifications</h1>
          <p>
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}.`
              : "You're all caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" onClick={handleMarkAllAsRead}>
            Mark all as read
          </Button>
        )}
      </div>

            {sorted.length === 0 ? (
        <Card>
          <EmptyState icon="🔔" message="No notifications yet." />
        </Card>
      ) : (
        <div className="notification-list">
          {sorted.map((n) => (
            <NotificationCard
              key={n.id}
              notification={n}
              onMarkAsRead={handleMarkAsRead}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;