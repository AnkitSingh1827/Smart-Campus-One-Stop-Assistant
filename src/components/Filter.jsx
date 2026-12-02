// options: array of strings. "All" is always added automatically.
function Filter({ options, value, onChange }) {
  return (
    <select
      className="filter-dropdown"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="All">All Categories</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

export default Filter;