// Interactive star rating input, now keyboard accessible:
// - Tab to focus a star, press Enter or Space to select it.
// - readOnly mode (used to display existing ratings) is announced
//   to screen readers as a single labeled value, not a set of controls.
function StarRating({ value, onChange, readOnly = false }) {
  const stars = [1, 2, 3, 4, 5];

  const handleKeyDown = (e, star) => {
    if (readOnly) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(star);
    }
  };

  return (
    <div
      className={`star-rating ${readOnly ? "read-only" : ""}`}
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `Rated ${value} out of 5 stars` : "Select a star rating"}
    >
      {stars.map((star) => (
        <span
          key={star}
          className={`star ${star <= value ? "star-filled" : ""}`}
          onClick={() => !readOnly && onChange(star)}
          role={readOnly ? undefined : "radio"}
          aria-checked={readOnly ? undefined : star === value}
          tabIndex={readOnly ? -1 : 0}
          onKeyDown={(e) => handleKeyDown(e, star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;