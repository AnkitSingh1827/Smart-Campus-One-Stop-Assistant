import EmptyState from "../components/EmptyState.jsx";
import { useState, useEffect } from "react";
import { loadData, saveData } from "../utils/storage.js";
import seedEvents from "../data/events.js";

import Card from "../components/Card.jsx";
import Modal from "../components/Modal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import Button from "../components/Button.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import EventCard from "../components/EventCard.jsx";

const STORAGE_KEY = "campusEvents";
const CATEGORIES = [
  "Workshop",
  "Seminar",
  "Hackathon",
  "Cultural",
  "Sports",
  "Technical",
  "Placement",
];

function Events() {
  const [events, setEvents] = useState(() =>
    loadData(STORAGE_KEY, seedEvents)
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [detailsEvent, setDetailsEvent] = useState(null);
  const [toast, setToast] = useState("");

  // Auto-hide the confirmation toast after a couple seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const persist = (updated) => {
    setEvents(updated);
    saveData(STORAGE_KEY, updated);
  };

  const filtered = events.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || e.category === category;
    return matchesSearch && matchesCategory;
  });

  const sorted = [...filtered].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const handleToggleRegister = (id) => {
    let willBeRegistered = false;

    const updated = events.map((e) => {
      if (e.id === id) {
        willBeRegistered = !e.registered;
        return { ...e, registered: !e.registered };
      }
      return e;
    });

    persist(updated);

    const changedEvent = updated.find((e) => e.id === id);
    setToast(
      willBeRegistered
        ? `You are registered for "${changedEvent.name}".`
        : `Your registration for "${changedEvent.name}" was cancelled.`
    );

    // Keep the details modal in sync if it's open for this event
    if (detailsEvent && detailsEvent.id === id) {
      setDetailsEvent(changedEvent);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Events</h1>
          <p>Discover and register for upcoming campus events.</p>
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}

      <Card className="toolbar-card">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search events..."
          />
          <Filter options={CATEGORIES} value={category} onChange={setCategory} />
        </div>
      </Card>

            {sorted.length === 0 ? (
        <Card>
          <EmptyState icon="📅" message="No events match your search or filter." />
        </Card>
      ) : (
        <div className="event-grid">
          {sorted.map((e) => (
            <EventCard
              key={e.id}
              event={e}
              onViewDetails={setDetailsEvent}
              onToggleRegister={handleToggleRegister}
            />
          ))}
        </div>
      )}

      {detailsEvent && (
        <Modal title={detailsEvent.name} onClose={() => setDetailsEvent(null)}>
          <div className="event-details">
            {detailsEvent.registered && (
              <StatusBadge status="success" label="You are registered" />
            )}
            <p><strong>Date:</strong> {detailsEvent.date}</p>
            <p><strong>Time:</strong> {detailsEvent.time}</p>
            <p><strong>Location:</strong> {detailsEvent.location}</p>
            <p><strong>Organizer:</strong> {detailsEvent.organizer}</p>
            <p><strong>Category:</strong> {detailsEvent.category}</p>
            <p className="event-description">{detailsEvent.description}</p>

            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setDetailsEvent(null)}>
                Close
              </Button>
              <Button
                variant={detailsEvent.registered ? "danger" : "primary"}
                onClick={() => handleToggleRegister(detailsEvent.id)}
              >
                {detailsEvent.registered ? "Cancel Registration" : "Register"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Events;