import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

function Home() {
  return (
    <div>
      <h1>Smart Campus One-Stop Assistant</h1>
      <p style={{ marginBottom: "24px" }}>
        Stage 2 design system is working — Navbar, Sidebar, Cards, Buttons,
        and Badges are all in place.
      </p>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <Card title="Sample Card">
          <p style={{ marginBottom: "12px" }}>
            This is a reusable card component.
          </p>
          <Button variant="primary">Primary Action</Button>
        </Card>

        <Card title="Status Examples">
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <StatusBadge status="success" label="Resolved" />
            <StatusBadge status="warning" label="In Progress" />
            <StatusBadge status="error" label="Rejected" />
            <StatusBadge status="neutral" label="Submitted" />
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Home;