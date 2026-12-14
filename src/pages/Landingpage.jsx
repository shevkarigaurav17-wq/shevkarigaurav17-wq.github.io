import { Link } from "react-router-dom";
import dashboard from "../assets/images/dashboard.png";
import "../App.css";
import Navbar, { BG, FONT } from "./Navbar";

const highlights = [
  { icon: "fa-solid fa-chart-line", label: "Real-time Monitoring" },
  { icon: "fa-solid fa-brain", label: "AI Root Cause Analysis" },
  { icon: "fa-solid fa-triangle-exclamation", label: "Instant Alerts" },
];

const BASE_TRANSFORM = "rotateY(-12deg) rotateX(4deg) rotateZ(1deg)";
const HOVER_TRANSFORM = "rotateY(-25deg) rotateX(4deg) rotateZ(1deg)";

function LandingPage() {
  return (
    <div
      className="d-flex flex-column w-100 overflow-hidden"
      style={{ backgroundColor: BG, height: "100dvh" }}
    >
      <Navbar />

      {/* Hero fills the remaining height; minHeight:0 lets flex children shrink */}
      <div
        className="container-fluid d-flex flex-column flex-grow-1 px-0 overflow-hidden"
        style={{ minHeight: 0 }}
      >
        <div className="row g-0 flex-grow-1 w-100 m-0" style={{ minHeight: 0 }}>
          {/* Text column */}
          <div className="col-12 col-md-6 d-flex flex-column justify-content-between ps-4 ps-md-5 pe-4 py-3 py-md-4">
            <div className="my-auto">
              <h1 className="display-4 pl-5 fw-bold text-light" style={FONT}>
                AI-Powered <br /> Production Monitoring
              </h1>
              <p className="text-light fs-5 pl-5">
                Detect issues. Find root causes. Keep your systems healthy.
              </p>

              <div className="d-flex flex-wrap gap-3 pl-5">
                <Link to="/signup" className="btn btn-primary btn-lg px-4 mr-3">Get Started</Link>
                <Link to="/login" className="btn btn-outline-primary btn-lg px-4">View Demo</Link>
              </div>
            </div>

            <div className="d-flex px-5 py-5 w-100 justify-content-between pt-3">
              {highlights.map(({ icon, label }) => (
                <div
                  key={label}
                  className="d-flex flex-column align-items-center text-center text-white"
                >
                  <i className={`${icon} circle-icon`} aria-hidden="true" />
                  <h6 className="m-0 pt-3 text-glow-yellow">{label}</h6>
                </div>
              ))}
            </div>
          </div>

          {/* Image column: clips the rotated image so it can't cause scroll */}
          <div
            className="col-12 col-md-6 d-none d-md-block position-relative overflow-hidden"
            style={{ perspective: "1500px", minHeight: 0 }}
          >
            <img
              src={dashboard}
              alt="AutoHeal AI dashboard preview"
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                objectFit: "cover",
                objectPosition: "top left",
                borderTopLeftRadius: "12px",
                transform: BASE_TRANSFORM,
                transformOrigin: "left center",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                boxShadow: "-25px 25px 50px rgba(37, 99, 235, 0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = HOVER_TRANSFORM;
                e.currentTarget.style.boxShadow =
                  "0 0 25px rgba(37, 99, 235, 0.8), 0 0 60px rgba(37, 99, 235, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = BASE_TRANSFORM;
                e.currentTarget.style.boxShadow =
                  "-25px 25px 50px rgba(37, 99, 235, 0.25)";
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;