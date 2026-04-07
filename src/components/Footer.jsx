import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-DEFAULT flex items-center justify-center rounded-sm">
                <span className="font-display font-black text-ink text-sm">J</span>
              </div>
              <span className="font-display font-bold text-2xl">
                jobbr<span className="text-amber-DEFAULT">.</span>
              </span>
            </div>
            <p className="font-body text-sm text-slate-mid leading-relaxed max-w-xs">
              Connecting ambitious professionals with companies that value their craft. Work that matters, every day.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="section-label text-amber-DEFAULT mb-4">Explore</p>
            <ul className="space-y-2">
              {["Browse Jobs", "Companies", "Salaries", "Blog"].map((l) => (
                <li key={l}>
                  <Link to="/jobs" className="font-body text-sm text-slate-mid hover:text-cream transition-colors duration-200">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="section-label text-amber-DEFAULT mb-4">Account</p>
            <ul className="space-y-2">
              {[["Sign in", "/login"], ["Register", "/register"], ["Dashboard", "/dashboard"]].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="font-body text-sm text-slate-mid hover:text-cream transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-dark pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-slate-mid">
            © {new Date().getFullYear()} Jobbr. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <span key={item} className="font-mono text-xs text-slate-mid hover:text-cream cursor-pointer transition-colors duration-200">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}