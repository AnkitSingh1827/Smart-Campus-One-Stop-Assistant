import { getSession, logout } from "../utils/auth.js";
import { useNavigate } from "react-router-dom";

function Navbar({ onToggleSidebar }) {
  const session = getSession();
  const navigate = useNavigate();
  const name = session?.name || (session?.role === "admin" ? "Admin" : "Student");
  const initial = name.charAt(0).toUpperCase() || "U";
  const roleLabel = session?.role === "admin" ? "Administrator" : "Student";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="navbar-hamburger"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          type="button"
        >
          ☰
        </button>
        <div className="navbar-brand-group" onClick={() => navigate(session?.role === "admin" ? "/admin" : "/dashboard")}>
          <span className="navbar-logo-icon">🏛️</span>
          <div>
            <span className="navbar-brand">Smart Campus</span>
            <span className="navbar-badge">{roleLabel}</span>
          </div>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-user-info">
          <span className="navbar-user-name">{name}</span>
          <span className="navbar-user-role">{session?.role === "admin" ? "Staff/Admin" : "Portal User"}</span>
        </div>
        <div className="navbar-profile" title={`${name} (${roleLabel})`}>
          {initial}
        </div>
        <button
          type="button"
          className="navbar-logout-btn"
          onClick={handleLogout}
          title="Sign out of your session"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;