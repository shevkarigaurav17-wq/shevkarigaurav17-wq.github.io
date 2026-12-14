import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function RecentIncidents({ incidents }) {
  return (
    <section className="dash-panel h-100">
      <header className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex gap-2">
          <i className="fa-solid fa-triangle-exclamation panel-icon text-danger" aria-hidden="true" />
          <div className="lh-sm">
            <h2 className="panel-title">Recent Incidents</h2>
            <p className="panel-sub mb-0">Latest production issues</p>
          </div>
        </div>
        <Link to="/incidents" className="btn-view-all">View All</Link>
      </header>

      <div className="table-responsive">
        <table className="dash-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Service</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((i) => (
              <tr key={i.id}>
                <td className="text-muted">{i.id}</td>
                <td>
                  <div className="fw-semibold">{i.title}</div>
                  <div className="panel-sub">{i.sub}</div>
                </td>
                <td>{i.service}</td>
                <td><StatusBadge status={i.status} /></td>
                <td className="text-muted text-nowrap">{i.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
