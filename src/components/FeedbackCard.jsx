import StarRating from "./StarRating.jsx";
import StatusBadge from "./StatusBadge.jsx";

function sentimentToBadge(sentiment) {
  if (sentiment === "Positive") return "success";
  if (sentiment === "Negative") return "error";
  return "neutral";
}

function FeedbackCard({ feedback }) {
  return (
    <div className="feedback-card hover-lift">
      <div className="feedback-card-header">
        <div>
          <h4>{feedback.service}</h4>
          <p className="event-meta-line">📅 {feedback.date}</p>
        </div>
        <StatusBadge
          status={sentimentToBadge(feedback.sentiment)}
          label={feedback.sentiment}
        />
      </div>

      <div style={{ margin: "4px 0 8px" }}>
        <StarRating value={feedback.rating} onChange={() => {}} readOnly />
      </div>

      <p className="event-description">{feedback.text}</p>
    </div>
  );
}

export default FeedbackCard;