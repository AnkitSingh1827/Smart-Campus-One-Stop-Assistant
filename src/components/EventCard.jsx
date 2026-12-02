import StatusBadge from "./StatusBadge.jsx";
import Button from "./Button.jsx";

function EventCard({ event, onViewDetails, onToggleRegister }) {
  return (
    <div className="event-card hover-lift">
      <div className="event-card-header">
        <h4>{event.name}</h4>
        {event.registered && (
          <StatusBadge status="success" label="Registered" />
        )}
      </div>

      <p className="event-meta-line">
        📅 {event.date} &nbsp;•&nbsp; ⏰ {event.time || "TBA"}
      </p>
      <p className="event-meta-line">📍 {event.location}</p>

      <div className="announcement-meta" style={{ marginTop: "6px" }}>
        <span className="tag">{event.category}</span>
        <span>{event.organizer}</span>
      </div>

      <div className="event-card-actions">
        <Button variant="secondary" onClick={() => onViewDetails(event)}>
          View Details
        </Button>
        <Button
          variant={event.registered ? "danger" : "primary"}
          onClick={() => onToggleRegister(event.id)}
        >
          {event.registered ? "Cancel Registration" : "Register"}
        </Button>
      </div>
    </div>
  );
}

export default EventCard;