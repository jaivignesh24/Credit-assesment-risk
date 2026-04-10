import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, LayoutDashboard, Home, BookOpen } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-logo">
            <ShieldCheck className="navbar-logo-icon" />
          </div>
          <div>
            <p className="navbar-title">Intelligent Credit Risk Assessment System</p>
            <p className="navbar-subtitle">Banking analytics dashboard</p>
          </div>
        </div>

        <nav className="navbar-links">
          <NavLink to="/" icon={<Home className="h-4 w-4" />}>
            Home
          </NavLink>
          <NavLink to="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>
            Dashboard
          </NavLink>
          <NavLink to="/guide" icon={<BookOpen className="h-4 w-4" />}>
            How to Use
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ to, icon, children }) {
  return (
    <Link to={to} className="navbar-link">
      <span className="navbar-link-icon">{icon}</span>
      <span className="navbar-link-text">{children}</span>
    </Link>
  );
}

export default Navbar;