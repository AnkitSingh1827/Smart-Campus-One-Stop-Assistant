import { useState } from "react";

function FaqCard({ faq }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="faq-card">
      <button
        className="faq-question"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span>{faq.question}</span>
        <span className="faq-toggle-icon">{expanded ? "−" : "+"}</span>
      </button>

      {expanded && (
        <div className="faq-answer">
          <p style={{ margin: 0 }}>{faq.answer}</p>
        </div>
      )}
    </div>
  );
}

export default FaqCard;