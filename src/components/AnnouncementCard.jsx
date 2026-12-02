import StatusBadge from "./StatusBadge.jsx";
import Button from "./Button.jsx";

function priorityToBadge(priority) {
  if (priority === "High") return "error";
  if (priority === "Medium") return "warning";
  return "neutral";
}

function AnnouncementCard({ announcement, isAdmin, onEdit, onDelete }) {
  return (
    <div className="announcement-card hover-lift">
      <div className="announcement-card-header">
        <h4>{announcement.title}</h4>
        <StatusBadge
          status={priorityToBadge(announcement.priority)}
          label={announcement.priority}
        />
      </div>
      <p style={{ marginTop: "6px" }}>{announcement.description}</p>
      <div className="announcement-meta">
        <span className="tag">{announcement.category}</span>
        <span>📅 {announcement.date}</span>
      </div>

      {isAdmin && (
        <div className="announcement-admin-actions">
          <Button variant="secondary" onClick={() => onEdit(announcement)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => onDelete(announcement.id)}>
            Delete
          </Button>
        </div>
      )}
    </div>
  );
}

export default AnnouncementCard;