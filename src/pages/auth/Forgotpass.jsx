import { useState } from "react";
import { Link } from "react-router-dom";
import signupArt from "../../assets/images/signupArt.png"; // shield / lock illustration

import "../../App.css";

const BG = "#06101b";
const FONT = { fontFamily: '"Trebuchet MS", sans-serif' };

const HEADING = "#0f1f3d";
const MUTED = "#5b6b82";
const BLUE = "#2563eb";
const CARD_BORDER = "1px solid #e3ebf6";
const BRAND = "AUTOHEAL AI";

const inputStyle = {
  borderRadius: "0.6rem",
  border: CARD_BORDER,
  padding: "0.65rem 0.9rem",
  fontSize: "0.9rem",
};

export default function ForgotPassword() {
  const [form, setForm] = useState({ email: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setError("");
    setSent(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form.email` to your backend here (fetch/axios) to trigger the reset email
    console.log("Forgot password:", form);
    setSent(true);
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh", overflowX: "hidden" }}>
      <div className="row g-0" style={{ minHeight: "100vh" }}>
        {/* Left: form (8 columns) */}
        <div
          className="col-12 col-lg-7 d-flex flex-column pt-2 pb-0"
          style={{
            background: "linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)",
            padding: "1.5rem clamp(1.25rem, 4vw, 3rem)",
            boxSizing: "border-box",
          }}
        >
          {/* Brand */}
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none" >
            <img src="/images/logo.png" alt={`${BRAND} logo`} height="40" />
            <span className="fw-bold fs-5 px-1 " style={{ ...FONT, color: HEADING ,fontSize:"30px"}}>{BRAND}</span>
          </Link>

          {/* Form card, centered */}
          <div style={{padding:"0px"}} className="d-flex flex-grow-1 align-items-center justify-content-center p-5 ">
            <form
              onSubmit={handleSubmit}
              style={{
                width: "100%",
                maxWidth: 420,
                background: "#fff",
                border: CARD_BORDER,
                borderRadius: "1.5rem",
                boxShadow: "0 10px 30px rgba(15,31,61,0.06)",
                padding: "2rem",
              }}
            >
              <h2 className="fw-bold text-center mb-1 pt-5" style={{ ...FONT, color: HEADING }}>
                FORGOT PASSWORD?
              </h2>
              <p className="small text-center mb-4 px-5" style={{ color: MUTED }}>
                Enter your email and we'll send you a reset link
              </p>

              <label htmlFor="email" className="form-label small fw-semibold" style={{ color: HEADING }}>
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control mb-2"
                style={inputStyle}
                placeholder="john@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />

              {error && (
                <div className="small text-danger mb-2" role="alert">{error}</div>
              )}

              {sent && (
                <div className="small text-success mb-2" role="status">
                  If an account exists for this email, a reset link has been sent.
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fw-semibold mt-3"
                style={{ borderRadius: "0.6rem" }}
              >
                Send reset link
              </button>

              <p className="small text-center mt-4 mb-0" style={{ color: MUTED }}>
                Remember your password?{" "}
                <Link to="/login" className="fw-semibold text-decoration-none" style={{ color: BLUE }}>
                  Back to login
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Right: image only (4 columns, hidden on mobile) */}
        <div
          className="d-none d-lg-block col-lg-5"
          style={{ backgroundColor: BG, position: "relative", overflow: "hidden" ,borderRadius:"1rem"}}
        >
          <img className="px-5"
            src={signupArt}
            alt="Shield protecting a production system"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "fill",
            }}
          />
        </div>
      </div>
    </div>
  );
}