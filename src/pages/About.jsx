import { Link } from "react-router-dom";
import Navbar, { BG, FONT } from "./Navbar";
import aboutHero from "../assets/images/abouthero.png";
import storyImg from "../assets/images/storyImg.png";
import "../App.css";

const PAGE_BG = "#f4f8ff";
const HERO_BG = "linear-gradient(180deg, #e8f0ff 0%, #f4f8ff 100%)";
const CARD_BORDER = "1px solid #e3ebf6";
const HEADING = "#0f1f3d";
const MUTED = "#5b6b82";
const BLUE = "#2563eb";
const SIDE = "clamp(1.25rem, 4vw, 4rem)";

const pillars = [
  { icon: "fa-solid fa-shield-halved", color: BLUE, bg: "#eef4ff", title: "Reliability", desc: "Keep systems running smoothly." },
  { icon: "fa-solid fa-bolt", color: "#f59e0b", bg: "#fff8e6", title: "Faster Resolution", desc: "Reduce downtime with AI." },
  { icon: "fa-solid fa-users", color: BLUE, bg: "#eef4ff", title: "Developer Focused", desc: "Built for modern engineering teams." },
  { icon: "fa-solid fa-globe", color: BLUE, bg: "#eef4ff", title: "Scalable Solutions", desc: "From startups to enterprises." },
];

const stats = [
  { value: "99.9%", color: BLUE, label: "Uptime for our platform" },
  { value: "87%", color: "#16a34a", label: "Root cause accuracy" },
  { value: "5x", color: "#f59e0b", label: "Faster incident resolution" },
];

const values = [
  { icon: "fa-solid fa-heart", color: "#ef4444", title: "Reliability", desc: "We believe in stable and dependable systems." },
  { icon: "fa-solid fa-users", color: BLUE, title: "Innovation", desc: "We use AI and modern technology to solve real problems." },
  { icon: "fa-solid fa-leaf", color: "#16a34a", title: "Simplicity", desc: "We keep things simple and easy to use." },
  { icon: "fa-solid fa-rocket", color: "#7c3aed", title: "Impact", desc: "We aim to make a positive impact on developers and teams worldwide." },
];

const section = { width: "100%", padding: `0.5rem ${SIDE}`, boxSizing: "border-box" };
const card = { background: "#fff", border: CARD_BORDER, borderRadius: "1.5rem", boxShadow: "0 2px 10px rgba(15,31,61,0.04)" };

function SectionTitle({ icon, color, bg, children }) {
  return (
    <div className="d-flex align-items-center gap-3 mb-2">
      <div
        className="d-flex align-items-center justify-content-center flex-shrink-0"
        style={{ borderRadius:50 ,width: 56, height: 56, backgroundColor: bg, color }}
      >
        <i className={`${icon} fs-4 `}  aria-hidden="true" />
      </div>
      <h2 className="fw-bold mb-0" style={{ ...FONT, color: HEADING }}>&nbsp;{children}</h2>
    </div>
  );
}

export default function About() {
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
      <div style={{ width: "100%", backgroundColor: BG }}>
        <Navbar />
      </div>

      {/* Hero */}
      <section className="pt-0 pb-5" style={{ ...section, background: HERO_BG, paddingTop: "3rem" ,paddingLeft:"5rem" }}>
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-7">
            <span
                className="badge rounded-pill bg-white mb-5 px-5 mt-3 py-3 fw-medium"
                style={{
                color: "#2563eb",
                border: "1px solid #2563eb",
                fontSize: "1.25rem",
            }}
              >
                    About
                </span>
            <h1 className="display-4 fw-bold mb-3" style={{ ...FONT, color: HEADING }}>
              Building a More
              <br />
              <span style={{ color: BLUE }}>Reliable Digital World</span>
            </h1>
            <p className="fs-5 " style={{ color: MUTED, maxWidth: 560 }}>
              PulseOps is an AI-powered production monitoring platform built to help
              teams detect, diagnose, and resolve issues faster.
            </p>
          </div>
          <div className="col-12 col-md-5 text-center ">
            <img src={aboutHero} alt="Engineer monitoring dashboards" className="w-100 d-block"  />
          </div>
        </div>
      </section>

      {/* Mission + pillars */}
      <section className="px-0 " style={section}>
        <div className="p-4 p-md-5 mb-2 " style={{ ...card, borderRadius: "0rem" }}>
          <SectionTitle  icon="fa-solid fa-bullseye" color="#ef4444" bg="#fee2e2">  Our Mission</SectionTitle>
          <p className="mb-0 ps-md-5 ms-md-3 py-3" style={{ color: MUTED }}>
            To make production systems more reliable and stress-free by combining
            real-time monitoring with AI-powered root cause analysis.
          </p>
          <div className="row g-4 py-5">
          {pillars.map(({ icon, color, bg, title, desc }) => (
            <div className="col-12 col-sm-6 col-lg-3" key={title}>
              <div className="h-100 p-4 text-center" style={{ background: bg, border: CARD_BORDER, borderRadius: "1.5rem" }}>
                <i className={`${icon} fs-2 mb-3`} style={{ color }} aria-hidden="true" />
                <h5 className="fw-semibold mb-1" style={{ color: HEADING }}>{title}</h5>
                <p className="small mb-0" style={{ color: MUTED }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        </div>

        
      </section>

      {/* Why PulseOps */}
      <section className="px-0" style={section}>
        <div className="p-4 p-md-5" style={{ ...card, borderRadius: "0rem" }}>
          <h2 className="fw-bold mb-2" style={{ ...FONT, color: HEADING }}>Why PulseOps?</h2>
          <p className="mb-4" style={{ color: MUTED }}>
            We combine real-time monitoring, intelligent analysis, and a clean,
            easy-to-use interface to help teams stay ahead of production issues.
          </p>
          <div className="row g-4 py-5">
            {stats.map(({ value, color, label }) => (
              <div className="col-12 col-md-4" key={label}>
                <div className="p-4 h-100" style={{ background: PAGE_BG, border: CARD_BORDER, borderRadius: "1.25rem" }}>
                  <div className="fw-bold" style={{ fontSize: "2.25rem", color }}>{value}</div>
                  <div className="small" style={{ color: MUTED }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-0" style={section}>
        <div className="p-4 p-md-5" style={{ ...card, borderRadius: "0%" }}>
          <div className="row align-items-center g-4">
            <div className="col-12 col-md-7">
              <SectionTitle icon="fa-solid fa-book-open" color={BLUE} bg="#e0ebff">Our Story</SectionTitle>
              <p className="mt-3 pt-5" style={{ color: MUTED }}>
                PulseOps started as a final year project with a simple goal — to help
                developers easily monitor their production systems and quickly find the
                root cause of issues using AI.
              </p>
              <p className="mb-0" style={{ color: MUTED }}>
                What began as a college project has grown into a powerful platform that
                can be used by real development teams to improve reliability and reduce
                downtime.
              </p>
            </div>
            <div className="col-12 col-md-5 px-5" >
              <img src={storyImg} alt="Developer monitoring production systems" className="w-100 d-block" style={{ borderRadius: "1.5rem", objectFit: "cover", maxHeight: 280 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section  style={{ ...section, paddingBottom: "3rem" }}>
        <div className="d-flex align-items-center gap-3 mb-4 py-3">
          <i className="fa-solid fa-star fs-3 fa-2xl" style={{ color: "#f59e0b" }} aria-hidden="true" />
          <h2 className="fw-bold mb-0" style={{ ...FONT, color: HEADING }}>&nbsp;Our Values</h2>
        </div>
        <div className="row g-4">
          {values.map(({ icon, color, title, desc }) => (
            <div className="col-12 col-sm-6 col-lg-3" key={title}>
              <div className="h-100 p-4 text-center" style={card}>
                <i className={`${icon} fs-2 mb-3`} style={{ color }} aria-hidden="true" />
                <h5 className="fw-semibold mb-1" style={{ color: HEADING }}>{title}</h5>
                <p className="small mb-0" style={{ color: MUTED }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}