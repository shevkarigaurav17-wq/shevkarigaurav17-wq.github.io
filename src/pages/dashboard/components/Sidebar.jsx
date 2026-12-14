import { Link, NavLink } from "react-router-dom";
import { navItems, currentUser } from "../data";

export default function Sidebar() {
  return (
    <aside className="dash-sidebar d-flex flex-column">
      <Link to="/" className="dash-brand d-flex align-items-center gap-2 text-decoration-none">
        <img src="/images/logo.png" alt="logo" className="p-1 mr-1" style={{width:"40px"}}/>
        <span>AUTOHEAL AI</span>
      </Link>

      <nav className="d-flex flex-column gap-1 mt-4" >
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `dash-nav-link ${isActive ? "active" : ""}`}
          >
            <i className={icon} aria-hidden="true" />
            <span >{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="dash-user mt-auto d-flex align-items-center gap-2">
        <Link to="/settings" ><span className="dash-avatar">{currentUser.name[0]}</span> </Link>
        <div className="lh-sm">
          <div className="fw-semibold small">{currentUser.name}</div>
          <div className="dash-user-email">{currentUser.email}</div>
        </div>
      </div>
    </aside>
  );
}
