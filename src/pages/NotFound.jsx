import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth.js";
import Button from "../components/Button.jsx";

function NotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate(isLoggedIn() ? "/dashboard" : "/");
  };

  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>This page doesn't exist, or may have moved.</p>
      <Button variant="primary" onClick={handleGoHome}>
        Go Back Home
      </Button>
    </div>
  );
}

export default NotFound;