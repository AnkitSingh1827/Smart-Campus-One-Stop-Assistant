import { useState } from "react";
import { loadData } from "../utils/storage.js";
import seedFeedback from "../data/feedback.js";

import Card from "../components/Card.jsx";
import FeedbackCard from "../components/FeedbackCard.jsx";

const STORAGE_KEY = "campusFeedback";

function AdminFeedback() {
  const [feedbackList] = useState(() =>
    loadData(STORAGE_KEY, seedFeedback)
  );

  const total = feedbackList.length;
  const avgRating = total
    ? (feedbackList.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1)
    : "0.0";

  const positiveCount = feedbackList.filter((f) => f.sentiment === "Positive").length;
  const neutralCount = feedbackList.filter((f) => f.sentiment === "Neutral").length;
  const negativeCount = feedbackList.filter((f) => f.sentiment === "Negative").length;

  const pct = (count) => (total ? Math.round((count / total) * 100) : 0);

  const sorted = [...feedbackList].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Manage Feedback</h1>
          <p>Review student feedback, ratings, and sentiment trends.</p>
        </div>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total Feedback</span>
        </Card>
        <Card className="stat-card">
          <span className="stat-number">{avgRating} ★</span>
          <span className="stat-label">Average Rating</span>
        </Card>
        <Card className="stat-card">
          <span className="stat-number">{positiveCount}</span>
          <span className="stat-label">Positive</span>
        </Card>
        <Card className="stat-card">
          <span className="stat-number">{negativeCount}</span>
          <span className="stat-label">Negative</span>
        </Card>
      </div>

      <Card title="Sentiment Breakdown" className="toolbar-card">
        <p className="sentiment-note" style={{ marginBottom: "12px" }}>
          Based on basic prototype keyword-matching sentiment analysis, not a
          machine-learning model.
        </p>

        <div className="sentiment-bar-row">
          <span className="sentiment-bar-label">Positive</span>
          <div className="sentiment-bar-track">
            <div
              className="sentiment-bar-fill positive"
              style={{ width: `${pct(positiveCount)}%` }}
            ></div>
          </div>
          <span>{pct(positiveCount)}%</span>
        </div>

        <div className="sentiment-bar-row">
          <span className="sentiment-bar-label">Neutral</span>
          <div className="sentiment-bar-track">
            <div
              className="sentiment-bar-fill neutral"
              style={{ width: `${pct(neutralCount)}%` }}
            ></div>
          </div>
          <span>{pct(neutralCount)}%</span>
        </div>

        <div className="sentiment-bar-row">
          <span className="sentiment-bar-label">Negative</span>
          <div className="sentiment-bar-track">
            <div
              className="sentiment-bar-fill negative"
              style={{ width: `${pct(negativeCount)}%` }}
            ></div>
          </div>
          <span>{pct(negativeCount)}%</span>
        </div>
      </Card>

      <Card title="All Feedback">
        {sorted.length === 0 ? (
          <div className="empty-state">
            <p>No feedback submitted yet.</p>
          </div>
        ) : (
          <div className="feedback-list">
            {sorted.map((fb) => (
              <FeedbackCard key={fb.id} feedback={fb} />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default AdminFeedback;