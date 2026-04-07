import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { isAuth, user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `font-body font-medium text-sm transition-colors duration-200 ${
      isActive ? "text-amber-DEFAULT border-b-2 border-amber-DEFAULT pb-0.5" : "text-slate-dark hover:text-ink"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur-sm border-b border-slate-soft shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-ink flex items-center justify-center rounded-sm group-hover:bg-amber-DEFAULT transition-colors duration-200">
            <span className="font-display font-black text-cream text-sm">J</span>
          </div>
          <span className="font-display font-bold text-xl text-ink">
            jobbr<span className="text-amber-DEFAULT">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/jobs" className={navLinkClass}>Browse Jobs</NavLink>
          {isAuth && <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>}
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuth ? (
            <>
              <span className="font-body text-sm text-slate-mid">
                Hi, {user?.name?.split(" ")[0]}
              </span>
              <button onClick={handleLogout} className="btn-secondary text-sm py-2">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
              <Link to="/register" className="btn-primary text-sm py-2">Get started</Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-slate-soft px-6 py-4 flex flex-col gap-4">
          <NavLink to="/jobs" className={navLinkClass} onClick={() => setMenuOpen(false)}>Browse Jobs</NavLink>
          {isAuth && (
            <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
          )}
          <div className="border-t border-slate-soft pt-4 flex flex-col gap-3">
            {isAuth ? (
              <button onClick={handleLogout} className="btn-secondary text-sm w-full">Sign out</button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-ghost text-sm text-center">Sign in</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-sm text-center">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}