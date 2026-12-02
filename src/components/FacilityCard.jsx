import Button from "./Button.jsx";

function FacilityCard({ facility, onViewDetails }) {
  return (
    <div className="facility-card hover-lift">
      <div className="facility-card-header">
        <h4>{facility.name}</h4>
        <span className="tag">{facility.category}</span>
      </div>
      <p className="event-meta-line">📍 {facility.location}</p>
      <p className="facility-description">{facility.description}</p>
      <p className="event-meta-line">🕒 {facility.hours}</p>

      <div style={{ marginTop: "12px" }}>
        <Button variant="secondary" onClick={() => onViewDetails(facility)}>
          View Details &amp; Services
        </Button>
      </div>
    </div>
  );
}

export default FacilityCard;