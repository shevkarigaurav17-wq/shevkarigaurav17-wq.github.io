import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { services as servicesData } from "./data";
import "./dashboard.css";


const FILTERS = ["All", "Healthy", "Warning", "Critical"];
const PAGE_SIZE = 5;

const badgeClass = {
  Healthy: "bg-success-subtle text-success",
  Warning: "bg-warning-subtle text-warning-emphasis",
  Critical: "bg-danger-subtle text-danger",
};

export default function Services() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const countOf = (f) =>
    f === "All" ? servicesData.length : servicesData.filter((s) => s.status === f).length;

  const filtered = useMemo(
    () =>
      servicesData.filter(
        (s) =>
          (filter === "All" || s.status === filter) &&
          s.name.toLowerCase().includes(query.toLowerCase())
      ),
    [filter, query]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="dash-shell d-flex">
      <Sidebar />

      <main className="dash-main flex-grow-1">
        <Topbar />

        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mt-4">
          <div>
            <h1 className="dash-title">Services</h1>
            <p className="dash-subtitle mb-0">All monitored services and their current status</p>
          </div>
          <button className="btn btn-primary fw-semibold">+ Add Service</button>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
          <div className="d-flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`btn btn-sm rounded-pill px-3 ${
                  filter === f ? "btn-primary" : "btn-light"
                }`}
                onClick={() => {
                  setFilter(f);
                  setPage(1);
                }}
              >
                {f} ({countOf(f)})
              </button>
            ))}
          </div>
          <input
            className="form-control form-control-sm w-auto"
            style={{ minWidth: 220 }}
            type="text"
            placeholder="Search services..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="card mt-3">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Response Time</th>
                  <th className="py-3">Uptime</th>
                  <th className="py-3">Last Incident</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr
                    key={s.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/services/${s.id}`)}
                  >
                    <td className="py-3 px-4 fw-medium">
                      <span className="me-3">⛨</span>
                      <Link to={`/services/${s.id}`} className="text-reset text-decoration-none">
                        {s.name}
                      </Link>
                    </td>
                    <td>
                      <span className={`badge fw-semibold ${badgeClass[s.status]}`}>
                        ● {s.status}
                      </span>
                    </td>
                    <td>{s.response}</td>
                    <td>{s.uptime}</td>
                    <td>{s.lastIncident}</td>
                    <td className="text-center">
                      <button className="btn btn-sm btn-link text-secondary" onClick={(e) => e.stopPropagation()}>⋮⋮</button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-muted">
                      No services found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 border-top">
            <small className="text-muted">
              Showing {filtered.length ? start + 1 : 0}–{Math.min(start + PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} services
            </small>
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage((p) => p - 1)}>‹</button>
              </li>
              {Array.from({ length: totalPages }, (_, k) => k + 1).map((n) => (
                <li key={n} className={`page-item ${page === n ? "active" : ""}`}>
                  <button className="page-link" onClick={() => setPage(n)}>{n}</button>
                </li>
              ))}
              <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage((p) => p + 1)}>›</button>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}