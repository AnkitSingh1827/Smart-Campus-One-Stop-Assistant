import { Component } from "react";

// Catches unexpected JavaScript errors anywhere below it in the tree
// and shows a friendly message instead of a blank screen or a raw
// technical error like "TypeError: Cannot read properties of undefined".
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Logged for developer debugging only - never shown to the user.
    console.error("Unexpected error caught by ErrorBoundary:", error, info);
  }

  handleGoHome = () => {
    this.setState({ hasError: false });
    window.location.href = "/dashboard";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-screen">
          <h2>Something went wrong</h2>
          <p>
            We hit an unexpected error. Try going back to your dashboard, or
            refresh the page. Your saved data is still safe in this browser.
          </p>
          <button className="btn btn-primary" onClick={this.handleGoHome}>
            Back to Dashboard
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;