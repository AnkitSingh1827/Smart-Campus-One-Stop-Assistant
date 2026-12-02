import StatusBadge from "./StatusBadge.jsx";

const STATUS_STEPS = [
  "Submitted",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Closed",
];

function statusToBadge(status) {
  if (status === "Resolved" || status === "Closed") return "success";
  if (status === "In Progress" || status === "Assigned") return "warning";
  if (status === "Under Review") return "neutral";
  return "neutral";
}

function getStepIndex(status) {
  const idx = STATUS_STEPS.indexOf(status);
  return idx >= 0 ? idx : 0;
}

function ComplaintCard({ complaint, isAdmin, onStatusChange }) {
  const currentStep = getStepIndex(complaint.status);

  return (
    <div className="complaint-card hover-lift">
      <div className="complaint-card-header">
        <div>
          <h4>{complaint.title}</h4>
          <p className="event-meta-line">{complaint.id} • Submitted: {complaint.date}</p>
        </div>
        <StatusBadge status={statusToBadge(complaint.status)} label={complaint.status} />
      </div>

      <div className="announcement-meta">
        <span className="tag">{complaint.category}</span>
        <span>📍 {complaint.location}</span>
        {complaint.priority && (
          <span className={`priority-tag priority-${complaint.priority.toLowerCase()}`}>
            {complaint.priority} Priority
          </span>
        )}
      </div>

      {complaint.description && (
        <p className="event-description">{complaint.description}</p>
      )}

      {/* Visual Status Progress Tracker */}
      <div className="complaint-stepper">
        <div className="stepper-track">
          <div
            className="stepper-progress"
            style={{ width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%` }}
          ></div>
        </div>
        <div className="stepper-steps">
          {STATUS_STEPS.map((step, idx) => {
            const isCompleted = idx <= currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={step}
                className={`stepper-node ${isCompleted ? "completed" : ""} ${
                  isCurrent ? "current" : ""
                }`}
                title={`Status: ${step}`}
              >
                <div className="stepper-dot">{isCompleted ? "✓" : idx + 1}</div>
                <span className="stepper-label">{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {complaint.attachment && (
        <p className="attachment-note">
          📎 Attachment: <strong>{complaint.attachment}</strong>
        </p>
      )}

      <div className="complaint-card-footer">
        <span className="event-meta-line">Last updated: {complaint.lastUpdated || complaint.date}</span>

        {isAdmin && (
          <label className="admin-status-select">
            <span>Update Status:</span>
            <select
              value={complaint.status}
              onChange={(e) => onStatusChange(complaint.id, e.target.value)}
            >
              {STATUS_STEPS.map((step) => (
                <option key={step} value={step}>
                  {step}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </div>
  );
}

export default ComplaintCard;