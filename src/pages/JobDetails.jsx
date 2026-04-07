import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { jobService } from "../services/jobService";
import { useAuth } from "../hooks/useAuth";
import { timeAgo, formatSalary } from "../utils/helpers";
import Loader from "../components/Loader";

export default function JobDetails() {
  const { id }       = useParams();
  const { isAuth }   = useAuth();
  const navigate     = useNavigate();
  const [job, setJob]           = useState(null);
  const [loading, setLoading]   = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    jobService.getJobById(id)
      .then(setJob)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-wrapper flex items-center justify-center"><Loader size="lg" text="Loading job…" /></div>;
  if (notFound || !job) return (
    <div className="page-wrapper flex flex-col items-center justify-center text-center px-6">
      <p className="text-5xl mb-4">🕵️</p>
      <h2 className="heading-display text-3xl mb-2">Job not found</h2>
      <p className="text-slate-mid mb-6">This listing may have been removed or expired.</p>
      <Link to="/jobs" className="btn-primary">Browse all jobs</Link>
    </div>
  );

  // JobResponse DTO fields:
  // id, title, description, company, location, type, category,
  // salary { min, max, currency }, requirements, postedAt, deadline, employerId
  const {
    title, description, company, location, type, category,
    salary, requirements = [], postedAt, deadline, employerId, logo,
  } = job;

  return (
    <div className="page-wrapper py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-slate-mid mb-8 animate-fade-up">
          <Link to="/jobs" className="hover:text-ink transition-colors">Jobs</Link>
          <span>/</span>
          <span className="text-ink truncate">{title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main content ──────────────────────────── */}
          <div className="lg:col-span-2 space-y-8 animate-fade-up animate-delay-100">
            {/* Company + title */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-sm bg-slate-soft flex items-center justify-center font-display font-bold text-2xl flex-shrink-0">
                {logo
                  ? <img src={logo} alt={company} className="w-full h-full object-cover rounded-sm" />
                  : company?.charAt(0).toUpperCase()
                }
              </div>
              <div>
                <p className="font-body text-sm text-slate-mid mb-1">{company}</p>
                <h1 className="heading-display text-3xl md:text-4xl">{title}</h1>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="tag">{type}</span>
                  {category && <span className="tag">{category}</span>}
                  <span className="tag flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {location}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display font-semibold text-xl mb-4">About the role</h2>
              <div className="font-body text-slate-dark leading-relaxed whitespace-pre-wrap">
                {description}
              </div>
            </div>

            {/* Requirements */}
            {requirements.length > 0 && (
              <div>
                <h2 className="font-display font-semibold text-xl mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 font-body text-slate-dark">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-DEFAULT flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ── Sidebar ───────────────────────────────── */}
          <div className="space-y-5 animate-fade-up animate-delay-200">
            {/* Apply card */}
            <div className="bg-white border border-slate-soft rounded-sm p-6 sticky top-24">
              {salary && (salary.min || salary.max) && (
                <div className="mb-5">
                  <p className="font-mono text-xs text-slate-mid mb-1">Salary</p>
                  <p className="font-display font-bold text-2xl text-amber-dark">
                    {formatSalary(salary.min, salary.max, salary.currency || "₹")}
                  </p>
                  <p className="font-mono text-xs text-slate-mid">per annum</p>
                </div>
              )}

              <div className="space-y-3 mb-6 text-sm font-body text-slate-dark">
                <div className="flex justify-between border-b border-slate-soft pb-3">
                  <span className="text-slate-mid">Posted</span>
                  <span>{timeAgo(postedAt)}</span>
                </div>
                {deadline && (
                  <div className="flex justify-between border-b border-slate-soft pb-3">
                    <span className="text-slate-mid">Deadline</span>
                    <span>{new Date(deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-mid">Job type</span>
                  <span>{type}</span>
                </div>
              </div>

              {isAuth ? (
                <Link to={`/jobs/${id}/apply`} className="btn-primary w-full text-center block text-base py-3">
                  Apply now →
                </Link>
              ) : (
                <div className="space-y-3">
                  <Link to={`/login`} className="btn-primary w-full text-center block text-base py-3">
                    Sign in to apply
                  </Link>
                  <p className="font-mono text-xs text-slate-mid text-center">
                    No account?{" "}
                    <Link to="/register" className="text-amber-dark hover:underline">Register free</Link>
                  </p>
                </div>
              )}
            </div>

            {/* Back link */}
            <button
              onClick={() => navigate(-1)}
              className="w-full btn-ghost text-sm text-center py-2 border border-slate-soft rounded-sm"
            >
              ← Back to jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}