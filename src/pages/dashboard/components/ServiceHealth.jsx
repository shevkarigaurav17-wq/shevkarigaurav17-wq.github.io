import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ServiceHealth({ services }) {
  return (
    <section className="dash-panel h-100">
      <header className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex gap-2">
          <i className="fa-solid fa-heart-pulse panel-icon" aria-hidden="true" />
          <div className="lh-sm">
            <h2 className="panel-title">Service Health</h2>
            <p className="panel-sub mb-0">Current service status</p>
          </div>
        </div>
        <Link to="/services" className="btn-view-all">View All</Link>
      </header>

      <div className="table-responsive">
        <table className="dash-table">
          <thead>
            <tr>
              <th>Service Name</th>
              <th>Status</th>
              <th>Response Time</th>
              <th>Uptime</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.name}>
                <td className="fw-semibold">
                  <i className="fa-solid fa-shield-halved me-2 text-muted" aria-hidden="true" />
                  {s.name}
                </td>
                <td><StatusBadge status={s.status} /></td>
                <td>{s.response}</td>
                <td>{s.uptime}</td>
                <td className="text-end text-muted">
                  <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
