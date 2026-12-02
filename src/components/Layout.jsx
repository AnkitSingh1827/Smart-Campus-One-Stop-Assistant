import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="app-shell">
      {/* Lets keyboard users skip repeated navbar/sidebar links and jump
          straight to the page content. Only becomes visible when focused. */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onToggleSidebar={toggleSidebar} />
      <div className="app-body">
        <Sidebar isOpen={sidebarOpen} />
        <main className="main-content" id="main-content">
          <div key={location.pathname} className="route-scene">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;