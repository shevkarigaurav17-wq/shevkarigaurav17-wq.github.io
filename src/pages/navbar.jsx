import { Link, NavLink } from "react-router-dom";

export const BG = "#092448";
export const FONT = { fontFamily: '"Trebuchet MS", sans-serif' };

const navLinks = [
  ["/features", "Features"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

function AuthButtons({ className = "" }) {
  return (
    <div className={className}>
      <Link to="/login" className="btn btn-outline-primary btn-lg px-2">Login</Link>
      <span className="p-2"></span>
      <Link to="/signup" className="btn btn-primary btn-lg px-2">Sign Up</Link>
    </div>
  );
}

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark">
  <div className="container-fluid" >
    <Link
      to="/"
      className="navbar-brand d-flex align-items-center gap-2 fw-bold m-0"
      
    >
      <img src="/images/logo.png" alt="AutoHeal AI logo" height="40" />
      <h3 className="fs-2 mb-0 text-light pl-1" style={FONT}>
        AUTOHEAL AI
      </h3>
    </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav mx-md-auto gap-md-3">
              {navLinks.map(([to, label]) => (
                <li className="nav-item" key={to}>
                  <NavLink
                    to={to}
                    className="nav-link link-light link-opacity-75 link-opacity-100-hover rounded px-3"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <AuthButtons className="d-none d-md-flex gap-3" />
          </div>
        </div>
      </nav>

      {/* Mobile sticky auth bar */}
      <div
        className="d-md-none fixed-bottom border-top border-secondary"
        style={{ backgroundColor: BG }}
      >
        <AuthButtons className="d-flex gap-3 p-3 justify-content-center" />
      </div>
    </>
  );
}