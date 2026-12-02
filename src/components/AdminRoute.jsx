import { Navigate } from "react-router-dom";
import { getSession, isLoggedIn } from "../utils/auth.js";

// Guards any /admin/* route. This is still just a prototype simulation:
// it checks the demo "role" value stored in localStorage, which anyone
// could edit manually in DevTools. It is not real access control.
function AdminRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  const session = getSession();
  if (session?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default AdminRoute;