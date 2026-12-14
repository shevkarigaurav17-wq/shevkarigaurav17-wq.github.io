import Sparkline from "./Sparkline";

const COLORS = {
  blue: "#2563eb",
  red: "#ef4444",
  orange: "#f59e0b",
  green: "#22c55e",
};

export default function StatCard({ label, value, note, noteDir, tone, icon, spark }) {
  return (
    <div className={`stat-card stat-${tone} my-1`} >
      <div className="d-flex justify-content-between align-items-start">
        <span className="stat-icon">
          <i className={icon} aria-hidden="true" />
        </span>
        <Sparkline data={spark} color={COLORS[tone]} />
      </div>

      <div className="stat-label mt-2">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">
        <i
          className={`fa-solid ${noteDir === "up" ? "fa-arrow-up" : "fa-arrow-down"}`}
          aria-hidden="true"
        />{" "}
        {note}
      </div>
    </div>
  );
}
