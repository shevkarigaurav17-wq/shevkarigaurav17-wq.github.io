import { Link } from "react-router-dom";
import dashboard from "../assets/images/dashboard.png";
import Navbar, { BG, FONT } from "./Navbar";
import "../App.css";

// Light palette taken from the screenshot
const PAGE_BG = "#f4f8ff";
const HERO_BG = "linear-gradient(180deg, #e8f0ff 0%, #f4f8ff 100%)";
const CARD_BORDER = "1px solid #e3ebf6";
const HEADING = "#0f1f3d";
const MUTED = "#5b6b82";

// Same horizontal padding for every section so everything lines up
const SIDE = "clamp(1.25rem, 4vw, 4rem)";

const features = [
  {
    icon: "fa-solid fa-wave-square",
    color: "#2563eb",
    tint: "#e0ebff",
    title: "Real-Time Monitoring",
    desc: "Monitor all your services, metrics, and infrastructure in real time with instant visibility.",
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    color: "#ef4444",
    tint: "#fee2e2",
    title: "Incident Detection",
    desc: "Automatically detect anomalies and production issues before they impact users.",
  },
  {
    icon: "fa-solid fa-brain",
    color: "#7c3aed",
    tint: "#ede4ff",
    title: "AI Root Cause Analysis",
    desc: "Automatically analyze logs, metrics, and traces to identify the root cause using AI.",
  },
  {
    icon: "fa-solid fa-bell",
    color: "#16a34a",
    tint: "#dcfce7",
    title: "Instant Alerts",
    desc: "Get notified via email, Slack, or SMS when critical issues occur.",
  },
  {
    icon: "fa-solid fa-chart-column",
    color: "#7c3aed",
    tint: "#ede4ff",
    title: "Detailed Metrics",
    desc: "Track response time, error rate, uptime, and more with interactive charts.",
  },
  {
    icon: "fa-solid fa-file-lines",
    color: "#f59e0b",
    tint: "#fef3c7",
    title: "Centralized Logs",
    desc: "View and search all your logs in one place with advanced filtering.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    color: "#2563eb",
    tint: "#e0ebff",
    title: "Multi-Service Support",
    desc: "Monitor multiple microservices, databases, and third-party APIs.",
  },
  {
    icon: "fa-solid fa-gear",
    color: "#ec4899",
    tint: "#fce7f3",
    title: "Custom Thresholds",
    desc: "Set your own alert rules and thresholds for each service.",
  },
  {
    icon: "fa-solid fa-users",
    color: "#0d9488",
    tint: "#ccfbf1",
    title: "Team Collaboration",
    desc: "Work together with your team to resolve incidents faster.",
  },
];

const insightPoints = [
  "Analyze logs, metrics, and traces",
  "Identify root cause with high accuracy",
  "Suggest actionable solutions",
  "Reduce downtime and MTTR",
];

const tabs = ["Logs", "Metrics", "Traces", "AI Analysis"];

const suggestedActions = [
  "Increase database connection pool size",
  "Optimize slow queries",
  "Enable auto-scaling",
];

export default function Features() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: PAGE_BG,
        overflowX: "hidden",
      }}
    >
      {/* Dark navbar strip */}
      <div style={{ width: "100%", backgroundColor: BG }}>
        <Navbar />
      </div>

      {/* Hero: full width, fills the rest of the first screen */}
      <section className="pr-0 mr-0 pb-0"
        style={{
          width: "100%",
          background: HERO_BG,
          minHeight: "calc(100vh - 72px)", // 72px = approx. navbar height, adjust to yours
          display: "flex",
        }}
      >
        <div className="pr-0 "
          style={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "stretch",
            padding: `3rem ${SIDE}`,
            boxSizing: "border-box",
          }}
        >
          {/* Left column: items spaced equally over the full height */}
          <div
            className="col-12 col-md-6"
            
          >
            <span
                className="badge rounded-pill bg-white px-5 py-3 fw-medium"
                style={{
                color: "#2563eb",
                border: "1px solid #2563eb",
                fontSize: "1.25rem",
            }}
              >
                    Features
                </span>

            <h1 className="display-4 fw-bold mb-0 pt-5" style={{ ...FONT, color: HEADING }}>
              Powerful Features for Modern Production Monitoring
            </h1>

            <p className="fs-5 mb-0 pt-2 pb-0 mb-5 " style={{ color: MUTED ,fontSize:"1.2rem"}}>
              Everything you need to detect issues, find root causes, and keep your
              systems running smoothly.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }} className="pt-2 mt-5 pb-0 mb-0">
              <Link to="/signup" className="btn btn-primary btn-lg px-5 py-3">Get Started</Link>
              <Link to="/login" className="btn btn-outline-primary btn-lg px-5 py-3 bg-white">
                View Demo
              </Link>
            </div>
          </div>

          {/* Right column: image, vertically centered */}
          {/* Right column: tilted image, vertically centered */}
<div
  className="col-12 col-md-6"
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    perspective: "1400px", // gives the tilt its 3D depth
    padding: "1rem",
  }}
>
  <img
    className="w-100 d-block rounded-4 "
    src={dashboard}
    alt="AutoHeal AI dashboard preview"
    style={{
      transform: "rotateY(-12deg) rotateX(4deg) rotateZ(1deg)",
      transformOrigin: "center",
      transition: "transform 0.4s ease",
      boxShadow: "-25px 25px 50px rgba(37, 99, 235, 0.25)",
    }}
    
    onMouseLeave={(e) => (e.currentTarget.style.transform = "rotateY(-20deg) rotateX(4deg) rotateZ(1deg)")}
    onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "rotateY(-50deg) rotateX(4deg) rotateZ(1deg)";
    e.currentTarget.style.boxShadow =
      "0 0 25px rgba(37, 99, 235, 0.8), 0 0 60px rgba(37, 99, 235, 0.6), -25px 25px 70px rgba(37, 99, 235, 0.4)";
  }}
  />
</div>
        </div>
      </section>

      {/* Key features */}
      <section style={{ width: "100%", padding: `3rem ${SIDE}`, boxSizing: "border-box" }}>
        <h2 className="fw-bold" style={{ ...FONT, color: HEADING }}>Key Features</h2>
        <p className="mb-4" style={{ color: MUTED }}>
          Built to help you monitor, diagnose, and resolve production issues faster with AI.
        </p>

        <div className="row g-4">
          {features.map(({ icon, color, tint, title, desc }) => (
            <div className="col-12 col-md-6 col-lg-4 py-2 " key={title} >
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: CARD_BORDER, boxShadow: "0 2px 10px rgba(15,31,61,0.04)" ,borderRadius: "1.75rem"}}
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                  style={{ width: 48, height: 48, backgroundColor: tint, color }}
                >
                  <i className={`${icon} fs-5`} aria-hidden="true" />
                </div>
                <h5 className="fw-semibold mb-2" style={{ color: HEADING }}>{title}</h5>
                <p className="small mb-0" style={{ color: MUTED }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI insights */}
      <section style={{ width: "100%", padding: `3rem ${SIDE}`, boxSizing: "border-box" }} className="px-0">
        <div
          className="rounded-4 p-4 p-md-5"
          style={{ background: "#eaf1ff", border: CARD_BORDER }}
        >
          <div className="row align-items-center g-5">
            <div className="col-12 col-md-6">
              <h2 className="fw-bold" style={{ ...FONT, color: HEADING }}>
                AI-Powered Insights for Faster Resolution
              </h2>
              <p style={{ color: MUTED }}>
                Our AI analyzes logs, metrics, and traces to provide accurate root cause
                analysis and actionable solutions.
              </p>

              <ul className="list-unstyled mb-4" style={{ color: HEADING }}>
                {insightPoints.map((point) => (
                  <li key={point} className="d-flex align-items-center gap-2 mb-2">
                    <i className="fa-solid fa-circle-check text-success" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <Link to="/signup" className="btn btn-primary btn-lg px-4">See AI in Action</Link>
            </div>

            <div className="col-12 col-md-6" >
              {/* Dark analysis panel */}
              <div
                className="rounded-4 overflow-hidden"
                style={{
                  backgroundColor: "#0b1628",
                  boxShadow: "0 20px 40px rgba(11,22,40,0.3)",
                  borderRadius:'50px'
                }}
              >
                <div className="d-flex gap-4 px-4 pt-3 border-bottom border-secondary border-opacity-25" style={{borderRadius:'50px'}}>
                  {tabs.map((tab) => (
                    <span
                      key={tab}
                      className={`pb-2 small ${
                        tab === "AI Analysis"
                          ? "text-white border-bottom border-primary border-2"
                          : "text-secondary"
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>

                <div className="p-4">
                  <div
                    className="rounded-3 p-3"
                    style={{
                      backgroundColor: "#111f36",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-3" style={{borderRadius:"10px"}}>
                      <span className="text-white fw-semibold">
                        <i className="fa-solid fa-brain text-danger me-2" aria-hidden="true" />
                        Root Cause Analysis
                      </span>
                      <span className="badge bg-danger">Critical</span>
                    </div>

                    <p className="fw-semibold mb-1" style={{ color: "#38bdf8" }}>
                      Probable Cause
                    </p>
                    <p className="small mb-2" style={{ color: "#38bdf8" }}>
                      Database connection pool exhaustion due to high traffic load.
                    </p>
                    <p className="text-success small fw-semibold mb-3">Confidence: 87%</p>

                    <p className="text-white fw-semibold small mb-2">Suggested Actions</p>
                    <ol className="text-light small ps-3 mb-0">
                      {suggestedActions.map((action) => (
                        <li key={action}>{action}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA: pushed to the bottom if the page is shorter than the screen */}
      <section 
        style={{
          width: "100%",
          padding: `0 ${SIDE} 3rem`,
          boxSizing: "border-box",
          marginTop: "auto",
          
        }}
      >
        <div
          className="rounded-4 text-center p-4 p-md-5"
          style={{
            background: "linear-gradient(135deg, #dbe8ff, #eaf1ff)",
            border: CARD_BORDER,
          }}
        >
          <h3 className="fw-bold" style={{ ...FONT, color: "Blue" }}>
            Ready to make your systems more reliable?
          </h3>
          <p style={{ color: MUTED }}>
            Join thousands of developers who trust AutoHeal AI for their production monitoring.
          </p>
          <Link to="/signup" className="btn btn-primary btn-lg px-5">
            Get Started for Free
          </Link>
        </div>
      </section>
    </div>
  );
}