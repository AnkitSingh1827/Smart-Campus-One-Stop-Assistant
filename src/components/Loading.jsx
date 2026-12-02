function Loading({ label = "Loading..." }) {
  return (
    <div className="loading-state">
      <div className="spinner"></div>
      <p>{label}</p>
    </div>
  );
}

export default Loading;