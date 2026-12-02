import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import { loadData, saveData } from "../utils/storage.js";
import seedEvents from "../data/events.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import Modal from "../components/Modal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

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

const emptyForm = {
  name: "",
  date: "",
  time: "",
  location: "",
  description: "",
  organizer: "",
  category: "Workshop",
};

function AdminEvents() {
  const [events, setEvents] = useState(() =>
    loadData(STORAGE_KEY, seedEvents)
  );
  const [modalMode, setModalMode] = useState(null); // "add" | eventObject | null
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const persist = (updated) => {
    setEvents(updated);
    saveData(STORAGE_KEY, updated);
  };

  const sorted = [...events].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const openAddModal = () => {
    setForm(emptyForm);
    setFormError("");
    setModalMode("add");
  };

  const openEditModal = (event) => {
    setForm({
      name: event.name,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      organizer: event.organizer,
      category: event.category,
    });
    setFormError("");
    setModalMode(event);
  };

  const closeModal = () => {
    setModalMode(null);
    setFormError("");
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.date || !form.location.trim()) {
      setFormError("Please fill in at least the name, date, and location.");
      return;
    }

    if (modalMode === "add") {
      const newEvent = {
        id: "EVT-" + Date.now(),
        name: form.name.trim(),
        date: form.date,
        time: form.time,
        location: form.location.trim(),
        description: form.description.trim(),
        organizer: form.organizer.trim(),
        category: form.category,
        registered: false,
      };
      persist([newEvent, ...events]);
    } else if (modalMode && typeof modalMode === "object") {
      const updated = events.map((ev) =>
        ev.id === modalMode.id
          ? {
              ...ev,
              name: form.name.trim(),
              date: form.date,
              time: form.time,
              location: form.location.trim(),
              description: form.description.trim(),
              organizer: form.organizer.trim(),
              category: form.category,
            }
          : ev
      );
      persist(updated);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this event? This cannot be undone.");
    if (!confirmed) return;
    persist(events.filter((ev) => ev.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Manage Events</h1>
          <p>Add, edit, or remove campus events.</p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          + Add Event
        </Button>
      </div>

            {sorted.length === 0 ? (
        <Card>
          <EmptyState
            icon="📅"
            message="No events yet."
            subtext='Click "+ Add Event" above to create one.'
          />
        </Card>
      ) : (
        <div className="admin-event-list">
          {sorted.map((ev) => (
            <Card key={ev.id} className="admin-event-row">
              <div className="admin-event-row-main">
                <div className="admin-event-row-header">
                  <h4>{ev.name}</h4>
                  {ev.registered && (
                    <StatusBadge status="success" label="Has registrations" />
                  )}
                </div>
                <p className="event-meta-line">
                  📅 {ev.date} • ⏰ {ev.time || "TBA"} • 📍 {ev.location}
                </p>
                <div className="announcement-meta">
                  <span className="tag">{ev.category}</span>
                  <span>{ev.organizer}</span>
                </div>
              </div>
              <div className="announcement-admin-actions">
                <Button variant="secondary" onClick={() => openEditModal(ev)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => handleDelete(ev.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {modalMode && (
        <Modal
          title={modalMode === "add" ? "Add Event" : "Edit Event"}
          onClose={closeModal}
        >
          <form onSubmit={handleSubmit} className="modal-form">
            {formError && <p className="form-error">{formError}</p>}

            <label>
              Event Name
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
              />
            </label>

            <label>
              Date
              <input
                type="date"
                value={form.date}
                onChange={(e) => handleFormChange("date", e.target.value)}
              />
            </label>

            <label>
              Time
              <input
                type="text"
                placeholder="e.g. 10:00 AM"
                value={form.time}
                onChange={(e) => handleFormChange("time", e.target.value)}
              />
            </label>

            <label>
              Location
              <input
                type="text"
                value={form.location}
                onChange={(e) => handleFormChange("location", e.target.value)}
              />
            </label>

            <label>
              Organizer
              <input
                type="text"
                value={form.organizer}
                onChange={(e) => handleFormChange("organizer", e.target.value)}
              />
            </label>

            <label>
              Category
              <select
                value={form.category}
                onChange={(e) => handleFormChange("category", e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => handleFormChange("description", e.target.value)}
              />
            </label>

            <div className="modal-actions">
              <Button variant="secondary" onClick={closeModal} type="button">
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {modalMode === "add" ? "Add Event" : "Save Changes"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default AdminEvents;