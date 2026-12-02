function Card({ title, children, className = "" }) {
  return (
    <div className={`card ${className}`.trim()}>
      {title && <h3 style={{ marginBottom: "12px" }}>{title}</h3>}
      {children}
    </div>
  );
}

export default Card;