import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { JobCardSkeleton } from "../components/Loader";
import { jobService } from "../services/jobService";

const CATEGORIES = ["Engineering", "Design", "Marketing", "Finance", "Product", "Data", "DevOps", "HR"];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    jobService.getAllJobs({ limit: 6 })          // ← was getJobs
      .then(d => setFeatured(d.jobs || []))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper">
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#0f0e0d 1px,transparent 1px),linear-gradient(90deg,#0f0e0d 1px,transparent 1px)", backgroundSize: "48px 48px" }}
        />
        {/* Amber blob */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-amber opacity-10 blur-3xl pointer-events-none" />

        <div className="container-main relative z-10 py-24">
          <div className="max-w-3xl">
            <p className="section-label animate-fade-up">— The modern job board</p>

            <h1 className="heading-display text-5xl md:text-7xl mt-4 mb-6 animate-fade-up animate-delay-100">
              Find work<br />
              that <span className="italic text-amber">matters.</span>
            </h1>

            <p className="font-body text-lg text-slate-mid max-w-xl leading-relaxed mb-10 animate-fade-up animate-delay-200">
              Curated opportunities at companies building things worth building. No noise, just signal.
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up animate-delay-300">
              <input
                type="text"
                placeholder="Job title, skill, or company…"
                className="input-field flex-1 text-base"
                onKeyDown={(e) => {
                  if (e.key === "Enter") window.location.href = `/jobs?search=${e.target.value}`;
                }}
              />
              <Link
                to="/jobs"
                className="btn-primary text-base px-8 py-3 text-center whitespace-nowrap"
              >
                Browse Jobs →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-12 animate-fade-up animate-delay-400">
              {[["2,400+", "Live roles"], ["800+", "Companies"], ["94%", "Match rate"]].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display font-bold text-2xl text-ink">{n}</p>
                  <p className="font-mono text-xs text-slate-mid">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────── */}
      <section className="py-16 bg-white border-y border-slate-soft">
        <div className="container-main">
          <p className="section-label mb-6">Browse by category</p>
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/jobs?category=${cat}`}
                className="font-body text-sm font-medium px-5 py-2.5 border-2 border-slate-soft rounded-sm
                           hover:border-amber hover:bg-amber hover:text-ink
                           transition-all duration-200 text-slate-dark"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Jobs ─────────────────────────────── */}
      <section className="py-20">
        <div className="container-main">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Latest openings</p>
              <h2 className="heading-display text-4xl">Featured Jobs</h2>
            </div>
            <Link to="/jobs" className="btn-secondary text-sm py-2.5 hidden md:inline-flex">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)
              : featured.length > 0
                ? featured.map((job, i) => (
                    <JobCard key={job._id} job={job} featured={i === 0} />
                  ))
                : (
                  <div className="col-span-3 text-center py-16 text-slate-mid font-body">
                    No jobs found. Check back soon!
                  </div>
                )
            }
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link to="/jobs" className="btn-secondary">View all jobs →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────── */}
      <section className="py-20">
        <div className="container-main">
          <div className="bg-ink rounded-sm p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber opacity-10 blur-3xl rounded-full" />
            <p className="section-label text-amber mb-4">For employers</p>
            <h2 className="heading-display text-4xl text-cream mb-4 max-w-md">
              Hire the people others miss.
            </h2>
            <p className="font-body text-slate-mid max-w-sm mb-8">
              Post a role and reach thousands of vetted professionals actively looking for their next opportunity.
            </p>
            <Link to="/register" className="btn-primary inline-block">
              Post a job — it's free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}