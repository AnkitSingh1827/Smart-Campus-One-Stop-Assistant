// Reusable empty state - used whenever a list/search/filter has no results.
function EmptyState({ icon = "📭", message, subtext }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <p className="empty-state-message">{message}</p>
      {subtext && <p className="empty-state-subtext">{subtext}</p>}
    </div>
  );
}

export default EmptyState;