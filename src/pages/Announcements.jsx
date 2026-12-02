import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import { getSession } from "../utils/auth.js";
import { loadData, saveData } from "../utils/storage.js";
import seedAnnouncements from "../data/announcements.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import Modal from "../components/Modal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import AnnouncementCard from "../components/AnnouncementCard.jsx";

const STORAGE_KEY = "campusAnnouncements";
const CATEGORIES = ["Academic", "Examination", "Event", "Placement", "Hostel", "General"];

const emptyForm = {
  title: "",
  description: "",
  category: "General",
  priority: "Low",
};

function Announcements() {
  const session = getSession();
  const isAdmin = session?.role === "admin";

  const [announcements, setAnnouncements] = useState(() =>
    loadData(STORAGE_KEY, seedAnnouncements)
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [modalMode, setModalMode] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const persist = (updated) => {
    setAnnouncements(updated);
    saveData(STORAGE_KEY, updated);
  };

  // ---- Search + Filter ----
  const filtered = announcements.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || a.category === category;
    return matchesSearch && matchesCategory;
  });

  // Sort so newest date appears first
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // ---- Admin: Add ----
  const openAddModal = () => {
    setForm(emptyForm);
    setFormError("");
    setModalMode("add");
  };

  // ---- Admin: Edit ----
  const openEditModal = (announcement) => {
    setForm({
      title: announcement.title,
      description: announcement.description,
      category: announcement.category,
      priority: announcement.priority,
    });
    setFormError("");
    setModalMode(announcement); // store the full object so we know its id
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

    if (!form.title.trim() || !form.description.trim()) {
      setFormError("Please fill in both the title and description.");
      return;
    }

    if (modalMode === "add") {
      const newAnnouncement = {
        id: "ANN-" + Date.now(),
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
        date: new Date().toISOString().slice(0, 10),
      };
      persist([newAnnouncement, ...announcements]);
    } else if (modalMode && typeof modalMode === "object") {
      const updated = announcements.map((a) =>
        a.id === modalMode.id
          ? {
              ...a,
              title: form.title.trim(),
              description: form.description.trim(),
              category: form.category,
              priority: form.priority,
            }
          : a
      );
      persist(updated);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this announcement?"
    );
    if (!confirmed) return;
    persist(announcements.filter((a) => a.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Announcements</h1>
          <p>Stay updated with the latest campus news.</p>
        </div>
        {isAdmin && (
          <Button variant="primary" onClick={openAddModal}>
            + Add Announcement
          </Button>
        )}
      </div>

      <Card className="toolbar-card">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search announcements..."
          />
          <Filter options={CATEGORIES} value={category} onChange={setCategory} />
        </div>
      </Card>

            {sorted.length === 0 ? (
        <Card>
          <EmptyState icon="📢" message="No announcements match your search or filter." />
        </Card>
      ) : (
        <div className="announcement-grid">
          {sorted.map((a) => (
            <AnnouncementCard
              key={a.id}
              announcement={a}
              isAdmin={isAdmin}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {modalMode && (
        <Modal
          title={modalMode === "add" ? "Add Announcement" : "Edit Announcement"}
          onClose={closeModal}
        >
          <form onSubmit={handleSubmit} className="modal-form">
            {formError && <p className="form-error">{formError}</p>}

            <label>
              Title
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleFormChange("title", e.target.value)}
              />
            </label>

            <label>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => handleFormChange("description", e.target.value)}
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
              Priority
              <select
                value={form.priority}
                onChange={(e) => handleFormChange("priority", e.target.value)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>

            <div className="modal-actions">
              <Button variant="secondary" onClick={closeModal} type="button">
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {modalMode === "add" ? "Add" : "Save Changes"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Announcements;