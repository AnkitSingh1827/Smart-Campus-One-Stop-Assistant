import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession, logout } from "../utils/auth.js";
import { loadData } from "../utils/storage.js";

import seedComplaints from "../data/complaints.js";
import seedEvents from "../data/events.js";
import seedAnnouncements from "../data/announcements.js";
import seedFeedback from "../data/feedback.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";

function AdminDashboard() {
  const session = getSession();
  const navigate = useNavigate();

  const [complaints] = useState(() =>
    loadData("campusComplaints", seedComplaints)
  );
  const [events] = useState(() =>
    loadData("campusEvents", seedEvents)
  );
  const [announcements] = useState(() =>
    loadData("campusAnnouncements", seedAnnouncements)
  );
  const [feedback] = useState(() =>
    loadData("campusFeedback", seedFeedback)
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const totalComplaints = complaints.length;
  const pendingComplaints = complaints.filter(
    (c) => c.status !== "Resolved" && c.status !== "Closed"
  ).length;
  const resolvedComplaints = complaints.filter(
    (c) => c.status === "Resolved" || c.status === "Closed"
  ).length;

  const quickLinks = [
    {
      icon: "📝",
      label: "Manage Complaints",
      description: "Review submitted student issues, assign tickets, and update resolution lifecycle status.",
      path: "/admin/complaints",
      count: `${pendingComplaints} Pending`,
    },
    {
      icon: "📢",
      label: "Manage Announcements",
      description: "Broadcast campus news, exam schedules, and department bulletins in real time.",
      path: "/admin/announcements",
      count: `${announcements.length} Total`,
    },
    {
      icon: "📅",
      label: "Manage Events",
      description: "Schedule workshops, hackathons, and cultural fests with registration tracking.",
      path: "/admin/events",
      count: `${events.length} Events`,
    },
    {
      icon: "💬",
      label: "Manage Feedback",
      description: "Analyze ratings and automated sentiment trends to improve student satisfaction.",
      path: "/admin/feedback",
      count: `${feedback.length} Reviews`,
    },
  ];

  return (
    <div className="page-fade-in">
      <div className="dashboard-header">
        <div>
          <div className="dashboard-greeting-row">
            <h1>Admin Control Centre 🛡️</h1>
          </div>
          <p>Welcome, {session?.name || "Administrator"}. Here is your live campus operations overview.</p>
        </div>
        <Button variant="secondary" onClick={handleLogout}>
          Log Out
        </Button>
      </div>

      <div className="stats-grid">
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{totalComplaints}</span>
            <span className="stat-label">Total Complaints</span>
          </div>
          <span className="stat-corner-icon">📋</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number" style={{ color: "#ef4444" }}>{pendingComplaints}</span>
            <span className="stat-label">Pending Action</span>
          </div>
          <span className="stat-corner-icon">⏳</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number" style={{ color: "#10b981" }}>{resolvedComplaints}</span>
            <span className="stat-label">Resolved Issues</span>
          </div>
          <span className="stat-corner-icon">✅</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{events.length}</span>
            <span className="stat-label">Active Events</span>
          </div>
          <span className="stat-corner-icon">📅</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{announcements.length}</span>
            <span className="stat-label">Announcements</span>
          </div>
          <span className="stat-corner-icon">📢</span>
        </Card>
        <Card className="stat-card hover-lift">
          <div className="stat-card-inner">
            <span className="stat-number">{feedback.length}</span>
            <span className="stat-label">Feedback Entries</span>
          </div>
          <span className="stat-corner-icon">⭐</span>
        </Card>
      </div>

      <h3 style={{ margin: "24px 0 16px" }}>Campus Management Modules</h3>
      <div className="admin-links-grid">
        {quickLinks.map((link) => (
          <Card key={link.path} className="admin-link-card hover-lift">
            <div className="admin-link-header">
              <span className="admin-module-icon">{link.icon}</span>
              <span className="badge badge-primary">{link.count}</span>
            </div>
            <h4>{link.label}</h4>
            <p style={{ marginBottom: "16px", color: "var(--color-text-muted)" }}>{link.description}</p>
            <Button variant="primary" className="btn-full" onClick={() => navigate(link.path)}>
              Open {link.label} &rarr;
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;