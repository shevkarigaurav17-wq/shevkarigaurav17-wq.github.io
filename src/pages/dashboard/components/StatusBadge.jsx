const TONES = {
  Healthy: "healthy",
  Critical: "critical",
  Warning: "warning",
  Investigating: "investigating",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${TONES[status] || "healthy"}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
