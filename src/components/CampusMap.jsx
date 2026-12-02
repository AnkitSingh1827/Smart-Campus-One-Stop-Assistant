// A responsive, animated visual campus map built with CSS Grid.
// Each location is an interactive positioned building block that can be selected
// by clicking or via the dropdown selector.

function CampusMap({ locations, selectedId, onSelect }) {
  return (
    <div className="campus-map">
      {locations.map((loc) => {
        const isSelected = loc.id === selectedId;
        const isGate = loc.name === "Main Gate";

        return (
          <button
            key={loc.id}
            type="button"
            className={
              "map-block" +
              (isSelected ? " map-block-selected" : "") +
              (isGate ? " map-block-gate" : "")
            }
            style={{
              gridColumn: loc.gridColumn,
              gridRow: loc.gridRow,
            }}
            onClick={() => {
              if (onSelect && !isGate) {
                onSelect(loc.id);
              }
            }}
            title={
              isGate
                ? "Main Gate (Starting point)"
                : `Click to view directions to ${loc.name}`
            }
            aria-pressed={isSelected}
          >
            <div className="map-block-icon">
              {isGate ? "🚪" : isSelected ? "📍" : "🏢"}
            </div>
            <span className="map-block-name">{loc.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default CampusMap;