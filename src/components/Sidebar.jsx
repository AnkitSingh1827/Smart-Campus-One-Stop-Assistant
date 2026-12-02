import { NavLink } from "react-router-dom";
import { getSession } from "../utils/auth.js";

const studentNavItems = [
  { label: "Dashboard", path: "/dashboard", icon: "📊" },
  { label: "Announcements", path: "/announcements", icon: "📢" },
  { label: "Events", path: "/events", icon: "📅" },
  { label: "Facilities", path: "/facilities", icon: "🏫" },
  { label: "Campus Navigation", path: "/navigation", icon: "🗺️" },
  { label: "Complaints", path: "/complaints", icon: "📝" },
  { label: "FAQs", path: "/faqs", icon: "❓" },
  { label: "AI Assistant", path: "/assistant", icon: "✨" },
  { label: "Feedback", path: "/feedback", icon: "⭐" },
  { label: "Notifications", path: "/notifications", icon: "🔔" },
];

const adminNavItems = [
  { label: "Admin Dashboard", path: "/admin", icon: "📊" },
  { label: "Manage Complaints", path: "/admin/complaints", icon: "📝" },
  { label: "Manage Announcements", path: "/admin/announcements", icon: "📢" },
  { label: "Manage Events", path: "/admin/events", icon: "📅" },
  { label: "Manage Feedback", path: "/admin/feedback", icon: "💬" },
];

function Sidebar({ isOpen }) {
  const session = getSession();
  const isAdmin = session?.role === "admin";
  const navItems = isAdmin ? adminNavItems : studentNavItems;

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-section-title">
        {isAdmin ? "Admin Navigation" : "Main Menu"}
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " active" : "")
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;