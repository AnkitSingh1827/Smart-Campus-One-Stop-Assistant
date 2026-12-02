import EmptyState from "../components/EmptyState.jsx";
import { useState, useEffect } from "react";
import { loadData, saveData } from "../utils/storage.js";
import { analyzeSentiment } from "../utils/sentimentEngine.js";
import seedFeedback from "../data/feedback.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import StarRating from "../components/StarRating.jsx";
import FeedbackCard from "../components/FeedbackCard.jsx";

const STORAGE_KEY = "campusFeedback";

const SERVICES = [
  "Library",
  "Canteen",
  "Hostel",
  "IT Support",
  "Administration",
  "Events",
  "Facilities",
];

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function Feedback() {
  const [feedbackList, setFeedbackList] = useState(() =>
    loadData(STORAGE_KEY, seedFeedback)
  );
  const [service, setService] = useState(SERVICES[0]);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState(false);

  useEffect(() => {
    if (!confirmation) return;
    const timer = setTimeout(() => setConfirmation(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmation]);

  const persist = (updated) => {
    setFeedbackList(updated);
    saveData(STORAGE_KEY, updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      setFormError("Please select a star rating.");
      return;
    }
    if (!text.trim()) {
      setFormError("Please write some feedback text.");
      return;
    }

    const newFeedback = {
      id: "FB-" + Date.now(),
      service,
      rating,
      text: text.trim(),
      date: todayISO(),
      sentiment: analyzeSentiment(text.trim()),
    };

    persist([newFeedback, ...feedbackList]);
    setFormError("");
    setRating(0);
    setText("");
    setService(SERVICES[0]);
    setConfirmation(true);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Feedback</h1>
          <p>Share your experience with campus services.</p>
        </div>
      </div>

      {confirmation && (
        <div className="toast">
          Thank you! Your feedback has been recorded.
        </div>
      )}

      <div className="feedback-layout">
        <Card title="Submit Feedback">
          <form onSubmit={handleSubmit} className="modal-form">
            {formError && <p className="form-error">{formError}</p>}

            <label>
              Service
              <select value={service} onChange={(e) => setService(e.target.value)}>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Rating
              <StarRating value={rating} onChange={setRating} />
            </label>

            <label>
              Feedback
              <textarea
                rows={4}
                placeholder="Tell us about your experience..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </label>

            <p className="sentiment-note">
              Note: sentiment shown below is from a basic prototype
              keyword-matching function, not a machine-learning model.
            </p>

            <Button variant="primary" type="submit">
              Submit Feedback
            </Button>
          </form>
        </Card>

        <Card title="Your Feedback History">
                    {feedbackList.length === 0 ? (
            <EmptyState icon="💬" message="No feedback submitted yet." />
          ) : (
            <div className="feedback-list">
              {feedbackList.map((fb) => (
                <FeedbackCard key={fb.id} feedback={fb} />
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default Feedback;