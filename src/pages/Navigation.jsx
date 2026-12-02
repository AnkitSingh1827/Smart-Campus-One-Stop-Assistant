import { useState } from "react";
import campusData from "../data/campusData.js";
import facilities from "../data/facilities.js";

import Card from "../components/Card.jsx";
import CampusMap from "../components/CampusMap.jsx";

function Navigation() {
  const [selectedId, setSelectedId] = useState("");

  // Don't offer "Main Gate" as a destination - it's the fixed starting point.
  const destinationOptions = campusData.filter(
    (loc) => loc.name !== "Main Gate"
  );

  const selectedLocation = campusData.find((loc) => loc.id === selectedId);

  const matchedFacility = selectedLocation?.facilityId
    ? facilities.find((f) => f.id === selectedLocation.facilityId)
    : null;

  return (
    <div className="page-fade-in">
      <div className="page-header">
        <div>
          <h1>Interactive Campus Navigation</h1>
          <p>
            Click any building directly on the interactive map or choose from the dropdown to get turn-by-turn directions.
          </p>
        </div>
      </div>

      <Card className="toolbar-card">
        <label className="nav-select-label">
          <span>🎯 Select Destination:</span>
          <select
            className="filter-dropdown nav-select"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">-- Choose a campus building / department --</option>
            {destinationOptions.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </label>
      </Card>

      <div className="navigation-grid">
        <Card title="Campus Map (Click Any Building)" className="map-card">
          <CampusMap
            locations={campusData}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />
          <div className="map-legend">
            <span className="map-legend-item">
              <span className="map-legend-dot map-legend-gate"></span> Main Gate (Start)
            </span>
            <span className="map-legend-item">
              <span className="map-legend-dot map-legend-selected"></span> Selected Destination
            </span>
            <span className="map-legend-item">
              <span className="map-legend-dot map-legend-building"></span> Clickable Building
            </span>
          </div>
        </Card>

        <Card title="Directions & Facility Details" className="directions-card">
          {!selectedLocation ? (
            <div className="empty-state">
              <span style={{ fontSize: "2rem", marginBottom: "8px" }}>🗺️</span>
              <p style={{ margin: 0 }}>
                Click on any building on the map or select from the dropdown above to view real-time directions and facility info.
              </p>
            </div>
          ) : (
            <div className="directions-content fade-in-up">
              <div className="directions-header">
                <h3>{selectedLocation.name}</h3>
                <span className="badge badge-primary">Active Route</span>
              </div>

              <div className="direction-step-card">
                <span className="direction-icon">🚶</span>
                <div>
                  <strong>Directions from Main Gate:</strong>
                  <p className="event-description" style={{ marginTop: "4px" }}>
                    {selectedLocation.directions}
                  </p>
                </div>
              </div>

              {matchedFacility && (
                <div className="facility-extra-info">
                  <div className="info-row">
                    <span>🕒 <strong>Hours:</strong></span>
                    <span>{matchedFacility.hours}</span>
                  </div>
                  <div className="info-row">
                    <span>📞 <strong>Contact:</strong></span>
                    <span>{matchedFacility.contact}</span>
                  </div>
                  <div className="info-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                    <span style={{ marginBottom: "6px" }}>⚡ <strong>Available Services:</strong></span>
                    <div className="chip-list">
                      {matchedFacility.services.map((service) => (
                        <span key={service} className="chip-tag">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default Navigation;