import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import { getSession } from "../utils/auth.js";
import { loadData, saveData } from "../utils/storage.js";
import seedComplaints from "../data/complaints.js";

import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import Modal from "../components/Modal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import ComplaintCard from "../components/ComplaintCard.jsx";

const STORAGE_KEY = "campusComplaints";
const NEXT_ID_KEY = "campusComplaintsNextId";

const CATEGORIES = [
  "Maintenance",
  "Hostel Issue",
  "IT Issue",
  "Classroom Issue",
  "Canteen Issue",
  "Other",
];

const PRIORITIES = ["Low", "Medium", "High"];

const emptyForm = {
  title: "",
  category: "Maintenance",
  description: "",
  location: "",
  priority: "Medium",
  attachment: "",
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function Complaints() {
  const session = getSession();
  const isAdmin = session?.role === "admin";

  const [complaints, setComplaints] = useState(() =>
    loadData(STORAGE_KEY, seedComplaints)
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const persist = (updated) => {
    setComplaints(updated);
    saveData(STORAGE_KEY, updated);
  };

  // ---- Filtering ----
  const filtered = complaints.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || c.category === category;
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // ---- Generate next complaint ID (continues from CMP-1001, 1002, 1003...) ----
  const getNextComplaintId = () => {
    const stored = localStorage.getItem(NEXT_ID_KEY);
    let nextNumber = stored ? parseInt(stored, 10) : 1004;
    localStorage.setItem(NEXT_ID_KEY, String(nextNumber + 1));
    return `CMP-${nextNumber}`;
  };

  // ---- Form handling ----
  const openForm = () => {
    setForm(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setFormError("");
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    handleFormChange("attachment", file ? file.name : "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.location.trim()) {
      setFormError("Please fill in the title, description, and location.");
      return;
    }

    const newComplaint = {
      id: getNextComplaintId(),
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      location: form.location.trim(),
      priority: form.priority,
      attachment: form.attachment || null,
      status: "Submitted",
      date: todayISO(),
      lastUpdated: todayISO(),
    };

    persist([newComplaint, ...complaints]);
    setShowForm(false);
    setConfirmation(newComplaint.id);
  };

  // ---- Admin: change status ----
  const handleStatusChange = (id, newStatus) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: newStatus, lastUpdated: todayISO() } : c
    );
    persist(updated);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Complaints & Service Requests</h1>
          <p>Submit issues and track their status until resolved.</p>
        </div>
        {!isAdmin && (
          <Button variant="primary" onClick={openForm}>
            + New Complaint
          </Button>
        )}
      </div>

      {confirmation && (
        <div className="toast">
          Your complaint was submitted successfully. Your complaint ID is{" "}
          <strong>{confirmation}</strong> — use it to track the status below.
        </div>
      )}

      <Card className="toolbar-card">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by title or complaint ID..."
          />
          <Filter options={CATEGORIES} value={category} onChange={setCategory} />
          <Filter
            options={["Submitted", "Under Review", "Assigned", "In Progress", "Resolved", "Closed"]}
            value={statusFilter}
            onChange={setStatusFilter}
          />
        </div>
      </Card>

            {sorted.length === 0 ? (
        <Card>
          <EmptyState icon="📝" message="No complaints match your search or filter." />
        </Card>
      ) : (
        <div className="complaint-list">
          {sorted.map((c) => (
            <ComplaintCard
              key={c.id}
              complaint={c}
              isAdmin={isAdmin}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {showForm && (
        <Modal title="Submit a New Complaint" onClose={closeForm}>
          <form onSubmit={handleSubmit} className="modal-form">
            {formError && <p className="form-error">{formError}</p>}

            <label>
              Complaint Title
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleFormChange("title", e.target.value)}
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

            <label>
              Location
              <input
                type="text"
                placeholder="e.g. Block A, Room 204"
                value={form.location}
                onChange={(e) => handleFormChange("location", e.target.value)}
              />
            </label>

            <label>
              Priority
              <select
                value={form.priority}
                onChange={(e) => handleFormChange("priority", e.target.value)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Attach a File (optional — prototype only)
              <input type="file" onChange={handleFileChange} />
            </label>
            {form.attachment && (
              <p className="attachment-note">
                Selected: {form.attachment} (this is a simulated placeholder —
                no file is actually uploaded in this prototype)
              </p>
            )}

            <div className="modal-actions">
              <Button variant="secondary" onClick={closeForm} type="button">
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Submit Complaint
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Complaints;