import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { LineChart, BarChart } from "./Charts";
import { services, incidents, makeLogs, series } from "./data";
import "./dashboard.css";

const TABS = ["Overview", "Metrics", "Logs", "Incidents", "Settings"];

const statusBadge = {
  Healthy: "bg-success-subtle text-success",
  Warning: "bg-warning-subtle text-warning-emphasis",
  Critical: "bg-danger-subtle text-danger",
};
const levelBadge = {
  ERROR: "bg-danger-subtle text-danger",
  WARN: "bg-warning-subtle text-warning-emphasis",
  INFO: "bg-success-subtle text-success",
};
const severityBadge = {
  Critical: "bg-danger-subtle text-danger",
  Warning: "bg-warning-subtle text-warning-emphasis",
};

const Shell = ({ children }) => (
  <div className="dash-shell d-flex">
    <Sidebar />
    <main className="dash-main flex-grow-1">
      <Topbar />
      {children}
    </main>
  </div>
);

export default function ServiceDetails() {
  const { id } = useParams();
  const service = services.find((s) => s.id === Number(id));
  const [tab, setTab] = useState("Overview");
  const [range, setRange] = useState("Last 24 hours");

  if (!service) {
    return (
      <Shell>
        <p className="mt-4">Service not found. <Link to="/services">Back to services</Link></p>
      </Shell>
    );
  }

  const logs = makeLogs(service.status);
  const related = incidents.filter((i) => i.service === service.name).slice(0, 4);
  const responseSeries = series(service.id, 40, service.responseMs, service.responseMs * 0.5);
  const errorSeries = series(service.id + 7, 24, service.errorRate, service.errorRate * 1.2);

  const d = service.delta;
  const sign = (n) => (n >= 0 ? "▲" : "▼");
  const stats = [
    { label: "Response Time", value: service.response, text: `${sign(d.response)} ${Math.abs(d.response)}%`, good: d.response <= 0 },
    { label: "Error Rate", value: `${service.errorRate}%`, text: `${sign(d.error)} ${Math.abs(d.error)}%`, good: d.error <= 0 },
    { label: "Uptime", value: service.uptime, text: `${sign(d.uptime)} ${Math.abs(d.uptime)}%`, good: d.uptime >= 0 },
    { label: "Requests/sec", value: service.requests, text: `${sign(d.requests)} ${Math.abs(d.requests)}%`, good: d.requests >= 0 },
  ];

  const show = (...names) => names.includes(tab);

  return (
    <Shell>
      <nav className="small text-muted mt-4">
        <Link to="/services" className="text-decoration-none">Services</Link> / {service.name}
      </nav>

      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mt-3">
        <div className="d-flex align-items-center gap-3">
          <div
            className={`rounded-3 d-flex align-items-center justify-content-center ${statusBadge[service.status]}`}
            style={{ width: 44, height: 44 }}
          >
            ▣
          </div>
          <div>
            <h1 className="dash-title mb-0 d-flex align-items-center gap-2">
              {service.name}
              <span className={`badge fs-6 ${statusBadge[service.status]}`}>● {service.status}</span>
            </h1>
            <p className="dash-subtitle mb-0">{service.description}</p>
          </div>
        </div>
        <select
          className="form-select form-select-sm w-auto"
          value={range}
          onChange={(e) => setRange(e.target.value)}
        >
          <option>Last hour</option>
          <option>Last 24 hours</option>
          <option>Last 7 days</option>
        </select>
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

      {show("Overview", "Metrics") && (
        <>
          <div className="row g-3 mt-1">
            {stats.map((s) => (
              <div className="col-6 col-lg-3" key={s.label}>
                <div className="card p-3 h-100">
                  <small className="text-muted">{s.label}</small>
                  <div className="fs-3 fw-bold">{s.value}</div>
                  <small className={s.good ? "text-success" : "text-danger"}>{s.text}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-3 mt-1">
            <div className="col-12 col-lg-6">
              <div className="card p-3 h-100">
                <h6 className="mb-3">Response Time (ms)</h6>
                <LineChart values={responseSeries} />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="card p-3 h-100">
                <h6 className="mb-3">Error Rate (%)</h6>
                <BarChart values={errorSeries} />
              </div>
            </div>
          </div>
        </>
      )}

      {show("Overview", "Logs", "Incidents") && (
        <div className="row g-3 mt-1 mb-4">
          {show("Overview", "Logs") && (
            <div className={show("Logs") ? "col-12" : "col-12 col-lg-6"}>
              <div className="card p-3 h-100">
                <h6 className="mb-3">Recent Logs</h6>
                {logs.map((l, i) => (
                  <div key={i} className="d-flex flex-wrap align-items-center gap-3 py-2 border-top small">
                    <span className="text-muted">{l.time}</span>
                    <span className={`badge ${levelBadge[l.level]}`}>{l.level}</span>
                    <span>{l.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {show("Overview", "Incidents") && (
            <div className={show("Incidents") ? "col-12" : "col-12 col-lg-6"}>
              <div className="card p-3 h-100">
                <h6 className="mb-3">Related Incidents</h6>
                {related.length === 0 && <small className="text-muted">No incidents for this service.</small>}
                {related.map((i) => (
                  <Link
                    key={i.id}
                    to={`/incidents/${i.id}`}
                    className="d-flex justify-content-between align-items-center gap-3 py-2 border-top text-reset text-decoration-none small"
                  >
                    <span className="d-flex align-items-center gap-2">
                      <span className={`badge ${severityBadge[i.severity] || "bg-secondary-subtle text-secondary-emphasis"}`}>
                        {i.severity || i.id}
                      </span>
                      <span>{i.title}</span>
                    </span>
                    <span className="text-muted">{i.time}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "Settings" && (
        <div className="card p-3 mt-3">
          <h6>Service settings</h6>
          <small className="text-muted">No settings configured for {service.name} yet.</small>
        </div>
      )}
    </Shell>
  );
}