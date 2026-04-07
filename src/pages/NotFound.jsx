import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-wrapper flex flex-col items-center justify-center text-center px-6 py-24">
      {/* Big 404 */}
      <div className="relative mb-8">
        <p className="font-display font-black text-[10rem] md:text-[14rem] leading-none text-slate-soft select-none">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-cream px-6 py-3 border-2 border-ink rounded-sm rotate-[-2deg]">
            <p className="font-display font-bold text-xl text-ink">Page not found</p>
          </div>
        </div>
      </div>

      <p className="font-body text-slate-mid max-w-sm mb-8 text-lg">
        Looks like this page packed up and left for a better opportunity.
      </p>

      <div className="flex gap-3 flex-wrap justify-center">
        <Link to="/" className="btn-primary">← Go home</Link>
        <Link to="/jobs" className="btn-secondary">Browse jobs</Link>
      </div>
    </div>
  );
}