import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { incidents as incidentsData } from "./data";
import "./dashboard.css";


const FILTERS = ["All", "Critical", "Warning", "Resolved"];
const PAGE_SIZE = 5;

const pillColor = {
  All: "btn-primary",
  Critical: "btn-danger-subtle text-danger",
  Warning: "btn-warning-subtle text-warning-emphasis",
  Resolved: "btn-secondary-subtle text-secondary-emphasis",
};

const severityBadge = {
  Critical: "bg-danger-subtle text-danger",
  Warning: "bg-warning-subtle text-warning-emphasis",
};

const statusBadge = {
  Open: "bg-primary-subtle text-primary",
  Investigating: "bg-primary-subtle text-primary",
  Resolved: "bg-success-subtle text-success",
};

const matches = (i, f) =>
  f === "All" || (f === "Resolved" ? i.status === "Resolved" : i.severity === f);

export default function Incidents() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      incidentsData.filter((i) => {
        const matchFilter = matches(i, filter);
        const q = query.toLowerCase();
        const matchQuery =
          i.title.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q) ||
          i.service.toLowerCase().includes(q);
        return matchFilter && matchQuery;
      }),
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
            <h1 className="dash-title">Incidents</h1>
            <p className="dash-subtitle mb-0">Track and manage production incidents</p>
          </div>
          <button className="btn btn-primary fw-semibold">⚠ Report Incident</button>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
          <div className="d-flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`btn btn-sm rounded-pill px-3 ${
                  filter === f ? "btn-primary" : "btn-light"
                } ${filter !== f && f !== "All" ? pillColor[f] : ""}`}
                onClick={() => {
                  setFilter(f);
                  setPage(1);
                }}
              >
                {f} ({incidentsData.filter((i) => matches(i, f)).length})
              </button>
            ))}
          </div>
          <input
            className="form-control form-control-sm w-auto"
            style={{ minWidth: 240 }}
            type="text"
            placeholder="Search incidents..."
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
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3">Title</th>
                  <th className="py-3">Service</th>
                  <th className="py-3">Severity</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => (
                  <tr
                    key={i.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/incidents/${i.id}`)}
                  >
                    <td className="py-3 px-4 text-secondary">{i.id}</td>
                    <td className="fw-medium">
                      <Link to={`/incidents/${i.id}`} className="text-reset text-decoration-none">
                        {i.title}
                      </Link>
                    </td>
                    <td className="text-secondary">{i.service}</td>
                    <td>
                      {i.severity ? (
                        <span className={`badge fw-semibold ${severityBadge[i.severity]}`}>
                          ● {i.severity}
                        </span>
                      ) : (
                        <span className="text-muted">···</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge fw-semibold ${statusBadge[i.status]}`}>
                        {i.status}
                      </span>
                    </td>
                    <td className="text-secondary">{i.time}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-muted">
                      No incidents found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 border-top">
            <small className="text-muted">
              Showing {filtered.length ? start + 1 : 0}–{Math.min(start + PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} incidents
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