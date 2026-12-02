// status can be "success", "warning", "error", or "neutral"
function StatusBadge({ status = "neutral", label }) {
  return <span className={`badge badge-${status}`}>{label}</span>;
}

export default StatusBadge;