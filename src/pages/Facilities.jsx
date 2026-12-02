import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import facilities from "../data/facilities.js";

import Card from "../components/Card.jsx";
import Modal from "../components/Modal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import FacilityCard from "../components/FacilityCard.jsx";

// Derive category list dynamically from the data instead of hardcoding,
// since facility categories are more varied than the other modules.
const CATEGORIES = [...new Set(facilities.map((f) => f.category))];

function Facilities() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [detailsFacility, setDetailsFacility] = useState(null);

  const filtered = facilities.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || f.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Campus Facilities</h1>
          <p>Find departments, labs, offices, and other campus services.</p>
        </div>
      </div>

      <Card className="toolbar-card">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search facilities..."
          />
          <Filter options={CATEGORIES} value={category} onChange={setCategory} />
        </div>
      </Card>

            {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="🏫" message="No facilities match your search or filter." />
        </Card>
      ) : (
        <div className="facility-grid">
          {filtered.map((f) => (
            <FacilityCard
              key={f.id}
              facility={f}
              onViewDetails={setDetailsFacility}
            />
          ))}
        </div>
      )}

      {detailsFacility && (
        <Modal title={detailsFacility.name} onClose={() => setDetailsFacility(null)}>
          <div className="facility-details">
            <span className="tag">{detailsFacility.category}</span>

            <p><strong>Location:</strong> {detailsFacility.location}</p>
            <p className="event-description">{detailsFacility.description}</p>
            <p><strong>Opening Hours:</strong> {detailsFacility.hours}</p>
            <p><strong>Contact:</strong> {detailsFacility.contact}</p>

            <p style={{ marginBottom: "6px" }}>
              <strong>Available Services:</strong>
            </p>
            <ul className="service-list">
              {detailsFacility.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Facilities;