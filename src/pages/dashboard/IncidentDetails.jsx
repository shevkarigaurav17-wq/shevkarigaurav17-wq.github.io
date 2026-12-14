import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { incidents, makeLogs } from "./data";
import "./dashboard.css";

const TABS = ["Overview", "Timeline", "Logs", "AI Analysis"];

const severityBadge = {
  Critical: "bg-danger-subtle text-danger",
  Warning: "bg-warning-subtle text-warning-emphasis",
};
const statusBtn = {
  Open: "btn-primary",
  Investigating: "btn-info",
  Resolved: "btn-success",
};
const levelBadge = {
  ERROR: "bg-danger-subtle text-danger",
  WARN: "bg-warning-subtle text-warning-emphasis",
  INFO: "bg-success-subtle text-success",
};
const chipColors = [
  "bg-danger-subtle text-danger",
  "bg-warning-subtle text-warning-emphasis",
  "bg-info-subtle text-info-emphasis",
];

const Shell = ({ children }) => (
  <div className="dash-shell d-flex">
    <Sidebar />
    <main className="dash-main flex-grow-1">
      <Topbar />
      {children}
    </main>
  </div>
);

export default function IncidentDetails() {
  const { id } = useParams();
  const incident = incidents.find((i) => i.id === id);
  const [tab, setTab] = useState("Overview");
  const [fixApplied, setFixApplied] = useState(false);

  if (!incident) {
    return (
      <Shell>
        <p className="mt-4">Incident not found. <Link to="/incidents">Back to incidents</Link></p>
      </Shell>
    );
  }

  const show = (...names) => names.includes(tab);
  const logs = makeLogs(
    incident.severity === "Critical" ? "Critical" : incident.severity === "Warning" ? "Warning" : "Healthy"
  );

  const info = [
    ["ID", incident.id],
    ["Title", incident.title],
    ["Service", incident.serviceId ? (
      <Link to={`/services/${incident.serviceId}`} className="text-decoration-none">{incident.service}</Link>
    ) : incident.service],
    ["Severity", incident.severity ? (
      <span className={`badge ${severityBadge[incident.severity]}`}>{incident.severity}</span>
    ) : "—"],
    ["Status", incident.status],
    ["Created", incident.created],
    ["Last Updated", incident.time],
  ];

  return (
    <Shell>
      <nav className="small text-muted mt-4">
        <Link to="/incidents" className="text-decoration-none">Incidents</Link> / {incident.id}
      </nav>

      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mt-3">
        <div className="d-flex align-items-start gap-3">
          <div
            className="rounded-3 bg-danger-subtle text-danger d-flex align-items-center justify-content-center"
            style={{ width: 44, height: 44 }}
          >
            ⚠
          </div>
          <div>
            <h1 className="dash-title mb-0 d-flex align-items-center gap-2">
              {incident.id}
              {incident.severity && (
                <span className={`badge fs-6 ${severityBadge[incident.severity]}`}>● {incident.severity}</span>
              )}
            </h1>
            <div>{incident.title}</div>
            <small className="text-muted">Opened {incident.time} · {incident.service}</small>
          </div>
        </div>
        <button className={`btn ${statusBtn[incident.status]} fw-semibold`}>{incident.status}</button>
      </div>

      <ul className="nav nav-tabs mt-4">
        {TABS.map((t) => (
          <li className="nav-item" key={t}>
            <button className={`nav-link ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
              {t}
            </button>
          </li>
        ))}
      </ul>

      {show("Overview") && (
        <div className="row g-3 mt-1">
          <div className="col-12 col-lg-5">
            <div className="card p-3 h-100">
              <h6 className="mb-3">Incident Information</h6>
              {info.map(([k, v]) => (
                <div key={k} className="d-flex small py-1">
                  <span className="text-muted" style={{ width: 110 }}>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-7 d-flex flex-column gap-3">
            <div className="card p-3">
              <h6>Description</h6>
              <small className="text-secondary">{incident.description}</small>
            </div>
            <div className="card p-3">
              <h6 className="mb-3">Affected Components</h6>
              <div className="d-flex flex-wrap gap-2">
                {incident.components.map((c, k) => (
                  <span key={c} className={`badge ${chipColors[k % chipColors.length]}`}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {show("Overview", "Timeline", "AI Analysis") && (
        <div className="row g-3 mt-1 mb-4">
          {show("Overview", "Timeline") && (
            <div className={show("Timeline") ? "col-12" : "col-12 col-lg-6"}>
              <div className="card p-3 h-100">
                <h6 className="mb-3">Timeline</h6>
                {incident.timeline.map((t, k) => (
                  <div key={k} className="position-relative ps-4 pb-3 border-start ms-2">
                    <span
                      className="position-absolute rounded-circle bg-primary"
                      style={{ width: 12, height: 12, left: -6, top: 4 }}
                    />
                    <div className="fw-semibold small">{t.title}</div>
                    <div className="small text-secondary">{t.text}</div>
                    <div className="small text-muted">{t.when}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {show("Overview", "AI Analysis") && (
            <div className={show("AI Analysis") ? "col-12" : "col-12 col-lg-6"}>
              <div className="card p-3 h-100 border-primary-subtle">
                <h6 className="mb-3">🧠 AI Root Cause Analysis</h6>
                <div className="border rounded-3 p-3 small">
                  <div className="fw-semibold mb-1">Probable Root Cause</div>
                  <div className="text-secondary">{incident.ai.rootCause}</div>
                  <div className="mt-3 text-success fw-semibold">Confidence: {incident.ai.confidence}%</div>
                </div>
                <div className="d-flex justify-content-between gap-2 mt-3">
                  <button className="btn btn-outline-primary btn-sm">View Detailed Analysis</button>
                  <button
                    className="btn btn-primary btn-sm"
                    disabled={fixApplied}
                    onClick={() => setFixApplied(true)}
                  >
                    {fixApplied ? "Fix Applied" : "Apply Fix"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "Logs" && (
        <div className="card p-3 mt-3">
          <h6 className="mb-3">Logs · {incident.service}</h6>
          {logs.map((l, k) => (
            <div key={k} className="d-flex flex-wrap align-items-center gap-3 py-2 border-top small">
              <span className="text-muted">{l.time}</span>
              <span className={`badge ${levelBadge[l.level]}`}>{l.level}</span>
              <span>{l.msg}</span>
            </div>
          ))}
        </div>
      )}
    </Shell>
  );
}
