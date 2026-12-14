import { useState } from "react";
import Navbar, { BG, FONT } from "./Navbar";
import "../App.css";
import contactHero from "../assets/images/contactHero.png"
const PAGE_BG = "#f4f8ff";
const HERO_BG = "linear-gradient(180deg, #e8f0ff 0%, #f4f8ff 100%)";
const CARD_BORDER = "1px solid #e3ebf6";
const HEADING = "#0f1f3d";
const MUTED = "#5b6b82";
const BLUE = "#2563eb";
const SIDE = "clamp(1.25rem, 4vw, 4rem)";
const SUPPORT_EMAIL = "support@pulseops.com";

const section = { width: "100%", padding: `1.25rem ${SIDE}`, boxSizing: "border-box" };
const card = {
  background: "#fff",
  border: CARD_BORDER,
  borderRadius: "1.5rem",
  boxShadow: "0 2px 10px rgba(15,31,61,0.04)",
};

const contactInfo = [
  { icon: "fa-solid fa-envelope", label: "Email", value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  { icon: "fa-solid fa-phone", label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: "fa-solid fa-location-dot", label: "Location", value: "Pune, Maharashtra, India" },
  { icon: "fa-solid fa-clock", label: "Working Hours", value: "Mon - Fri, 9:00 AM - 6:00 PM (IST)" },
];

const socials = [
  { icon: "fa-brands fa-github", label: "GitHub", href: "#" },
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", href: "#", color: "#0a66c2" },
  { icon: "fa-brands fa-twitter", label: "Twitter", href: "#", color: "#1d9bf0" },
  { icon: "fa-brands fa-youtube", label: "YouTube", href: "#", color: "#ef4444" },
];

const faqs = [
  {
    q: "What is PulseOps?",
    a: "PulseOps is an AI-powered production monitoring platform that helps teams detect, diagnose, and resolve issues faster.",
  },
  {
    q: "How does the AI root cause analysis work?",
    a: "It analyzes your logs, metrics, and traces together, finds patterns that match the incident, and suggests the most likely cause with a confidence score.",
  },
  {
    q: "Is PulseOps free to use?",
    a: "You can get started for free. Paid plans add higher limits and team features.",
  },
  {
    q: "Can I integrate it with my existing tools?",
    a: "Yes. PulseOps sends alerts to email, Slack, and SMS, and works with common databases, APIs, and microservices.",
  },
  {
    q: "Do you offer support?",
    a: `Yes. Email us at ${SUPPORT_EMAIL} and we'll reply within one business day.`,
  },
];

function IconCircle({ icon, color = BLUE, bg = "#e0ebff", size = 44 }) {
  return (
    <div
      className="d-flex align-items-center justify-content-center flex-shrink-0"
      style={{ width: size, height: size, borderRadius: "50%", backgroundColor: bg, color }}
    >
      <i className={icon} aria-hidden="true" />
    </div>
  );
}

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);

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
      <section className="pt-0 pb-5" style={{ ...section, background: HERO_BG, paddingBottom: "2rem",paddingLeft: "5rem" }}>
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-7 pr-0">
            <span
                className="badge rounded-pill bg-white px-5 py-3 mb-5 fw-medium"
                style={{
                color: "#2563eb",
                border: "1px solid #2563eb",
                fontSize: "1.25rem",
            }}
              >
                    Contact Us
                </span>
            <h1 className="display-4 fw-bold mb-3" style={{ ...FONT, color: HEADING }}>
              Get <span style={{ color: BLUE }}>in Touch</span>
            </h1>
            <p className="fs-5 mb-0" style={{ color: MUTED, maxWidth: 520 }}>
              Have questions, feedback, or want to collaborate? We'd love to hear from you.
            </p>
          </div>
          <div className="col-12 col-md-5 p-0 w-100 text-center">
            <img
              src={contactHero}
              alt="Developer at a laptop with email icons"
              className="w-100 d-block"
              style={{ maxHeight: 500, objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      {/* Contact info + follow us */}
      <section style={section}>
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="p-4 h-100" style={{ ...card, borderRadius: "1.75rem" }}>
              <div className="d-flex align-items-center gap-3 mb-4">
                <IconCircle icon="fa-solid fa-address-book" color="#16a34a" bg="#dcfce7" />
                <div>
                  <h5 className="fw-bold mb-0" style={{ color: HEADING }}>Contact Information</h5>
                  <p className="small mb-0" style={{ color: MUTED }}>
                    You can reach us through the following channels.
                  </p>
                </div>
              </div>

              <div className="d-flex flex-column gap-3">
                {contactInfo.map(({ icon, label, value, href }) => (
                  <div className="d-flex align-items-center gap-3 py-2" key={label}>
                    <IconCircle icon={icon} />
                    <div>
                      <div className="small fw-bold px-2" style={{ color: HEADING }}>{label}</div>
                      {href ? (
                        <a
                          href={href}
                          className="small text-decoration-none p-2"
                          style={{ color: label === "Email" ? BLUE : MUTED }}
                        >
                          {value}
                        </a>
                      ) : (
                        <div className="small p-2" style={{ color: MUTED }}>{value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="p-4 h-100" style={{ ...card, borderRadius: "1.75rem" }}>
              <div className="d-flex align-items-center gap-3 mb-4">
                <IconCircle icon="fa-solid fa-bell" color="#16a34a" bg="#dcfce7" />
                <div>
                  <h5 className="fw-bold mb-0" style={{ color: HEADING }}>Follow Us</h5>
                  <p className="small mb-0" style={{ color: MUTED }}>
                    Stay updated with our latest features and announcements.
                  </p>
                </div>
              </div>
              <div className="d-flex justify-content-center p-5 gap-3">
                {socials.map(({ icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="d-flex align-items-center mx-3 justify-content-center text-decoration-none"
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: "0.9rem",
                      background: "#fff",
                      border: CARD_BORDER,
                      boxShadow: "0 2px 8px rgba(15,31,61,0.06)",
                      color: color || HEADING,
                      fontSize: "1.15rem",
                    }}
                  >
                    <i className={icon} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={section}>
        <div className="p-4 p-md-4" style={{ ...card, borderRadius: "1.75rem" }}>
          <div className="d-flex align-items-center gap-3 mb-4">
            <IconCircle icon="fa-solid fa-question" color="#fff" bg={BLUE} size={48} />
            <div>
              <h4 className="fw-bold mb-0" style={{ ...FONT, color: HEADING }}>
                Frequently Asked Questions
              </h4>
              <p className="small mb-0" style={{ color: MUTED }}>
                Find quick answers to common questions.
              </p>
            </div>
          </div>

          <div className="d-flex flex-column gap-2">
            {faqs.map(({ q, a }, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  style={{ border: CARD_BORDER, borderRadius: "0.9rem", background: "#fff", overflow: "hidden" }}
                >
                  <button
                    type="button"
                    className="w-100 d-flex justify-content-between align-items-center border-0 bg-transparent text-start px-3 py-3"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    style={{ color: HEADING, fontWeight: 500 }}
                  >
                    {q}
                    <i
                      className="fa-solid fa-chevron-right small"
                      aria-hidden="true"
                      style={{
                        color: MUTED,
                        transition: "transform 0.2s ease",
                        transform: open ? "rotate(90deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>
                  {open && (
                    <p className="small px-3 pb-3 mb-0" style={{ color: MUTED }}>
                      {a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ ...section, paddingBottom: "3rem", marginTop: "auto" }}>
        <div
          className="text-center p-4 p-md-5"
          style={{
            background: "linear-gradient(135deg, #dbe8ff, #eaf1ff)",
            border: CARD_BORDER,
            borderRadius: "1.75rem",
          }}
        >
          <h3 className="fw-bold" style={{ ...FONT, color: HEADING }}>Still have questions?</h3>
          <p style={{ color: MUTED }}>
            We're here to help. Send us an email and we'll get back to you soon.
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="btn btn-primary btn-lg px-5"
            style={{ borderRadius: "0.75rem" }}
          >
            <i className="fa-solid fa-paper-plane me-2" aria-hidden="true" />
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}