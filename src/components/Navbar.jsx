import React from 'react';
import { NavLink } from 'react-router-dom';

// Reusable navigation link styling helper
const navLinkClasses = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? 'bg-brand text-white shadow-md shadow-brand/30'
      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
  }`;

// Site-wide navbar anchoring routing to top of the app
const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
        {/* Branding: quick identity for hackathon demo */}
        <NavLink to="/" className="text-2xl font-bold text-brand-dark">
          Carbon Quest
        </NavLink>

        {/* Route links to key demo sections */}
        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/" className={navLinkClasses} end>
            Home
          </NavLink>
          <NavLink to="/calculator" className={navLinkClasses}>
            Calculator
          </NavLink>
          <NavLink to="/report" className={navLinkClasses}>
            Impact Report
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClasses}>
            Dashboard
          </NavLink>
          <NavLink to="/insights" className={navLinkClasses}>
            Insights
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
