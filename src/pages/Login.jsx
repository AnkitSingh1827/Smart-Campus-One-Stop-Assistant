import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import { loginAs } from "../utils/auth.js";

function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleLogin = (role) => {
    loginAs(role, name);
    navigate(role === "admin" ? "/admin" : "/dashboard");
  };

  return (
    <div className="login-page page-fade-in">
      <Card className="login-card">
        <div className="login-header-icon">🏛️</div>
        <h2>Welcome to Smart Campus</h2>
        <p className="login-subtext">
          Enter your name and select a demo profile to enter the campus dashboard.
        </p>

        <div className="login-input-group">
          <label htmlFor="login-name" className="login-label">
            Your Full Name (Optional)
          </label>
          <input
            id="login-name"
            type="text"
            className="login-name-input"
            placeholder="e.g. Alex Johnson"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="role-select">
          <div
            className="role-card hover-lift"
            onClick={() => handleLogin("student")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleLogin("student")}
          >
            <div className="role-card-header">
              <span className="role-icon">🎓</span>
              <div>
                <h4>Student Portal</h4>
                <span className="role-badge">Student Access</span>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              Access events, file complaints, explore facilities, and chat with the AI assistant.
            </p>
          </div>

          <div
            className="role-card hover-lift"
            onClick={() => handleLogin("admin")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleLogin("admin")}
          >
            <div className="role-card-header">
              <span className="role-icon">🛡️</span>
              <div>
                <h4>Administrator</h4>
                <span className="role-badge role-badge-admin">Admin Controls</span>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              Manage complaints lifecycle, create announcements, edit events, and view feedback analytics.
            </p>
          </div>
        </div>

        <div className="login-note-box">
          <span className="note-icon">💡</span>
          <p className="login-note" style={{ margin: 0 }}>
            Instant Demo Access: Select either role above to log in immediately without a password.
          </p>
        </div>
      </Card>
    </div>
  );
}

export default Login;