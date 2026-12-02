import { useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

const features = [
  {
    icon: "🗺️",
    title: "Facilities & Navigation",
    text: "Interactive visual campus map with turn-by-turn directions to labs, halls, and offices.",
  },
  {
    icon: "📝",
    title: "Real-Time Complaints",
    text: "Submit issues with priority tracking and live status updates from submission to resolution.",
  },
  {
    icon: "✨",
    title: "Gemini AI Assistant",
    text: "Instant smart answers powered by Google Gemini, tailored specifically to campus knowledge.",
  },
  {
    icon: "📅",
    title: "Events & Workshops",
    text: "Stay connected with hackathons, guest lectures, and cultural fests with one-click registration.",
  },
  {
    icon: "📢",
    title: "Live Announcements",
    text: "Direct alerts on exams, timetable revisions, maintenance schedules, and placement drives.",
  },
  {
    icon: "⭐",
    title: "Campus Feedback",
    text: "Voice your opinions with instant star ratings and automated sentiment intelligence.",
  },
];

const stats = [
  { value: "12+", label: "Campus Facilities" },
  { value: "24/7", label: "AI Assistance" },
  { value: "100%", label: "Real-Time Tracking" },
];

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page page-fade-in">
      <div className="landing-hero-badge">
        <span className="pulse-sparkle">✨</span> Next-Gen Smart Campus Experience
      </div>

      <h1 className="landing-title">
        One Platform for <span className="gradient-text">Everything Campus</span>
      </h1>
      <p className="landing-subtitle">
        Announcements, interactive navigation, event registrations, complaint lifecycle tracking, and a smart Gemini-powered campus assistant — all in one unified portal.
      </p>

      <div className="landing-cta-group">
        <Button variant="primary" className="btn-lg hero-btn-glow" onClick={() => navigate("/login")}>
          Launch Portal &rarr;
        </Button>
        <button
          type="button"
          className="btn btn-secondary btn-lg"
          onClick={() => navigate("/login")}
        >
          Demo Login
        </button>
      </div>

      <div className="landing-stats-row">
        {stats.map((st) => (
          <div key={st.label} className="landing-stat-box">
            <span className="landing-stat-value">{st.value}</span>
            <span className="landing-stat-label">{st.label}</span>
          </div>
        ))}
      </div>

      <div className="landing-features-grid">
        {features.map((feature) => (
          <Card key={feature.title} className="landing-feature-card hover-lift">
            <div className="feature-icon-badge">{feature.icon}</div>
            <h4>{feature.title}</h4>
            <p>{feature.text}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Landing;