export default function CriticalBanner({ count = 1 }) {
  if (!count) return null;
  return (
    <div className="critical-banner mb-3 d-flex align-items-center gap-3" role="alert">
      <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
      <div className="lh-sm">
        <div className="fw-semibold small">
          {count} {count === 1 ? "Service" : "Services"} in Critical State
        </div>
        <div className="critical-banner-sub">Some systems need attention</div>
      </div>
    </div>
  );
}
