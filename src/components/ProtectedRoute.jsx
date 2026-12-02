import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth.js";

// Simulated route guard: if there's no demo session in localStorage,
// redirect to /login. This is a UX simulation, not real security -
// anyone could bypass it by setting localStorage manually in DevTools.
function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;