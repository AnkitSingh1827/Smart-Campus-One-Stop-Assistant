import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession, logout } from "../utils/auth.js";
import { loadData } from "../utils/storage.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import EmptyState from "../components/EmptyState.jsx";

import seedAnnouncements from "../data/announcements.js";
import seedEvents from "../data/events.js";
import seedComplaints from "../data/complaints.js";
import seedNotifications from "../data/notifications.js";

function statusToBadge(status) {
  if (status === "Resolved" || status === "Closed") return "success";
  if (status === "In Progress" || status === "Assigned") return "warning";
  return "neutral";
}

function Dashboard() {
  const session = getSession();
  const navigate = useNavigate();

  const [announcements] = useState(() =>
    loadData("campusAnnouncements", seedAnnouncements)
  );
  const [events] = useState(() =>
    loadData("campusEvents", seedEvents)
  );
  const [complaints] = useState(() =>
    loadData("campusComplaints", seedComplaints)
  );
  const [notifications] = useState(() =>
    loadData("campusNotifications", seedNotifications)
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const activeComplaintsCount = complaints.filter(
    (c) => c.status !== "Resolved" && c.status !== "Closed"
  ).length;

  const upcomingEventsCount = events.length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const registeredEventsCount = events.filter((e) => e.registered).length;

  const latestAnnouncements = [...announcements]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const upcomingEvents = [...events]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const recentComplaints = [...complaints]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const greetingName = session?.name || "Student";

  return (
    <div className="page-fade-in">
      <div className="dashboard-header">
        <div>
          <div className="dashboard-greeting-row">
            <h1>Welcome back, {greetingName}! 👋</h1>
          </div>
          <p>Here is your daily campus overview, active requests, and upcoming activities.</p>
        </div>
        <div className="header-actions">
          <Button variant="secondary" onClick={handleLogout}>
            Log Out
          </Button>
        </div>
      </div>

      <div className="quick-actions">
        <button
          type="button"
          className="quick-action-btn hover-lift"
          onClick={() => navigate("/complaints")}
        >
          <span className="qa-icon">📝</span>
          <span className="qa-text">Submit Complaint</span>
        </button>
        <button
          type="button"
          className="quick-action-btn hover-lift"
          onClick={() => navigate("/navigation")}
        >
          <span className="qa-icon">🗺️</span>
          <span className="qa-text">Campus Navigation</span>
        </button>
        <button
          type="button"
          className="quick-action-btn hover-lift"
          onClick={() => navigate("/facilities")}
        >
          <span className="qa-icon">🏫</span>
          <span className="qa-text">Find Facilities</span>
        </button>
        <button
          type="button"
          className="quick-action-btn hover-lift"
          onClick={() => navigate("/events")}
        >
          <span className="qa-icon">📅</span>
          <span className="qa-text">Explore Events</span>
        </button>
        <button
          type="button"
          className="quick-action-btn quick-action-ai hover-lift"
          onClick={() => navigate("/assistant")}
        >
          <span className="qa-icon">✨</span>
          <span className="qa-text">Ask AI Assistant</span>
        </button>
      </div>

      <div className="stats-grid">
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{activeComplaintsCount}</span>
            <span className="stat-label">Active Complaints</span>
          </div>
          <span className="stat-corner-icon">📝</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{upcomingEventsCount}</span>
            <span className="stat-label">Upcoming Events</span>
          </div>
          <span className="stat-corner-icon">📅</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{unreadNotificationsCount}</span>
            <span className="stat-label">Unread Alerts</span>
          </div>
          <span className="stat-corner-icon">🔔</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{registeredEventsCount}</span>
            <span className="stat-label">My Registrations</span>
          </div>
          <span className="stat-corner-icon">🎟️</span>
        </Card>
      </div>

      <div className="dashboard-grid">
        <Card title="📢 Latest Announcements" className="dashboard-panel">
          {latestAnnouncements.length === 0 ? (
            <EmptyState icon="📢" message="No announcements yet." />
          ) : (
            <ul className="preview-list">
              {latestAnnouncements.map((a) => (
                <li key={a.id} className="preview-item">
                  <div className="preview-item-info">
                    <strong>{a.title}</strong>
                    <p style={{ margin: "2px 0 0" }}>{a.category} • {a.date}</p>
                  </div>
                  <StatusBadge
                    status={a.priority === "High" ? "error" : "neutral"}
                    label={a.priority}
                  />
                </li>
              ))}
            </ul>
          )}
          <div className="panel-footer-btn">
            <Button variant="secondary" className="btn-full" onClick={() => navigate("/announcements")}>
              View All Announcements &rarr;
            </Button>
          </div>
        </Card>

        <Card title="📅 Upcoming Events" className="dashboard-panel">
          {upcomingEvents.length === 0 ? (
            <EmptyState icon="📅" message="No upcoming events." />
          ) : (
            <ul className="preview-list">
              {upcomingEvents.map((e) => (
                <li key={e.id} className="preview-item">
                  <div className="preview-item-info">
                    <strong>{e.name}</strong>
                    <p style={{ margin: "2px 0 0" }}>{e.date} • {e.location}</p>
                  </div>
                  {e.registered ? (
                    <StatusBadge status="success" label="Registered" />
                  ) : (
                    <span className="tag">{e.category}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="panel-footer-btn">
            <Button variant="secondary" className="btn-full" onClick={() => navigate("/events")}>
              View All Events &rarr;
            </Button>
          </div>
        </Card>

        <Card title="📝 Recent Complaints" className="dashboard-panel">
          {recentComplaints.length === 0 ? (
            <EmptyState icon="📝" message="No complaints submitted yet." />
          ) : (
            <ul className="preview-list">
              {recentComplaints.map((c) => (
                <li key={c.id} className="preview-item">
                  <div className="preview-item-info">
                    <strong>{c.title}</strong>
                    <p style={{ margin: "2px 0 0" }}>{c.id} • {c.date}</p>
                  </div>
                  <StatusBadge status={statusToBadge(c.status)} label={c.status} />
                </li>
              ))}
            </ul>
          )}
          <div className="panel-footer-btn">
            <Button variant="secondary" className="btn-full" onClick={() => navigate("/complaints")}>
              View All Complaints &rarr;
            </Button>
          </div>
        </Card>
      </div>

      <Card className="assistant-shortcut hover-lift">
        <div className="assistant-shortcut-text">
          <div className="assistant-shortcut-icon">✨</div>
          <div>
            <h3>Need Quick Campus Answers?</h3>
            <p style={{ margin: 0 }}>
              Ask the Gemini-powered Campus AI Assistant about facility timings, building directions, event registrations, and procedures.
            </p>
          </div>
        </div>
        <Button variant="primary" className="hero-btn-glow" onClick={() => navigate("/assistant")}>
          Chat with Assistant &rarr;
        </Button>
      </Card>
    </div>
  );
}

export default Dashboard;