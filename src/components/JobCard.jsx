import React from "react";
import { Link } from "react-router-dom";
import { timeAgo, formatSalary, truncate } from "../utils/helpers";

const TYPE_COLORS = {
  "Full-time":  "bg-emerald-50 text-emerald-700",
  "Part-time":  "bg-blue-50 text-blue-700",
  "Remote":     "bg-purple-50 text-purple-700",
  "Contract":   "bg-orange-50 text-orange-700",
  "Internship": "bg-pink-50 text-pink-700",
};

export default function JobCard({ job, featured = false }) {
  const {
    _id, title, company, location, type, salary,
    description, postedAt, logo, category,
  } = job;

  const badgeClass = TYPE_COLORS[type] || "bg-slate-soft text-slate-dark";

  return (
    <Link
      to={`/jobs/${_id}`}
      className={`block group ${
        featured
          ? "bg-ink text-cream border border-slate-dark hover:border-amber-DEFAULT"
          : "bg-white border border-slate-soft hover:border-amber-DEFAULT hover:shadow-lg"
      } rounded-sm p-6 transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          {/* Company Logo placeholder */}
          <div className={`w-11 h-11 rounded-sm flex items-center justify-center text-lg font-display font-bold flex-shrink-0 ${
            featured ? "bg-amber-DEFAULT text-ink" : "bg-slate-soft text-ink"
          }`}>
            {logo
              ? <img src={logo} alt={company} className="w-full h-full object-cover rounded-sm" />
              : company?.charAt(0).toUpperCase()
            }
          </div>
          <div>
            <p className={`font-body text-xs font-medium ${featured ? "text-slate-mid" : "text-slate-mid"}`}>
              {company}
            </p>
            <h3 className={`font-display font-semibold text-base leading-tight group-hover:text-amber-DEFAULT transition-colors duration-200 ${
              featured ? "text-cream" : "text-ink"
            }`}>
              {title}
            </h3>
          </div>
        </div>

        {featured && (
          <span className="font-mono text-xs text-amber-DEFAULT border border-amber-DEFAULT px-2 py-0.5 rounded-sm flex-shrink-0">
            Featured
          </span>
        )}
      </div>

      {/* Description */}
      <p className={`font-body text-sm leading-relaxed mb-4 ${featured ? "text-slate-mid" : "text-slate-mid"}`}>
        {truncate(description, 100)}
      </p>

      {/* Tags row */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`font-mono text-xs px-2.5 py-1 rounded-sm ${badgeClass}`}>{type}</span>
        {category && (
          <span className={`font-mono text-xs px-2.5 py-1 rounded-sm ${featured ? "bg-slate-dark text-slate-mid" : "bg-slate-soft text-slate-dark"}`}>
            {category}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`font-body text-xs flex items-center gap-1 ${featured ? "text-slate-mid" : "text-slate-mid"}`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {location}
          </span>
          {(salary?.min || salary?.max) && (
            <span className={`font-mono text-xs font-medium ${featured ? "text-amber-light" : "text-amber-dark"}`}>
              {formatSalary(salary.min, salary.max)}
            </span>
          )}
        </div>
        <span className={`font-mono text-xs ${featured ? "text-slate-dark" : "text-slate-mid"}`}>
          {timeAgo(postedAt)}
        </span>
      </div>
    </Link>
  );
}