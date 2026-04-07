import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard";
import { JobCardSkeleton } from "../components/Loader";
import { jobService } from "../services/jobService";

const JOB_TYPES = [
  { label: "Full-time",  value: "FULL_TIME"  },
  { label: "Part-time",  value: "PART_TIME"  },
  { label: "Remote",     value: "REMOTE"     },
  { label: "Contract",   value: "CONTRACT"   },
  { label: "Internship", value: "INTERNSHIP" },
];

const CATEGORIES = ["Engineering", "Design", "Marketing", "Finance", "Product", "Data", "DevOps", "HR"];

export default function Jobs() {
  const [searchParams] = useSearchParams();

  const [jobs, setJobs]       = useState([]);
  const [total, setTotal]     = useState(0);
  const [pages, setPages]     = useState(1);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search:   searchParams.get("search")   || "",
    location: searchParams.get("location") || "",
    type:     searchParams.get("type")     || "",
    category: searchParams.get("category") || "",
    page:     1,
  });

  const fetchJobs = useCallback(async (f) => {
    setLoading(true);
    try {
      const data = await jobService.getJobs(f);
      setJobs(data.jobs || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchJobs(filters); }, [filters]);

  const setFilter = (key, val) =>
    setFilters(p => ({ ...p, [key]: val, page: 1 }));

  const clearFilters = () =>
    setFilters({ search: "", location: "", type: "", category: "", page: 1 });

  const activeCount = [filters.type, filters.category, filters.location].filter(Boolean).length;

  return (
    <div className="page-wrapper py-12">
      <div className="container-main">

        {/* Page title */}
        <div className="mb-8 animate-fade-up">
          <p className="section-label mb-2">Explore opportunities</p>
          <h1 className="heading-display text-4xl">Browse Jobs</h1>
        </div>

        {/* Search bar */}
        <div className="flex gap-3 mb-6 animate-fade-up animate-delay-100">
          <input
            type="text"
            placeholder="Search job title, company, or keyword…"
            value={filters.search}
            onChange={e => setFilter("search", e.target.value)}
            className="input-field flex-1"
          />
          <input
            type="text"
            placeholder="Location…"
            value={filters.location}
            onChange={e => setFilter("location", e.target.value)}
            className="input-field w-44"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Sidebar filters ──────────────────────── */}
          <aside className="w-full lg:w-56 flex-shrink-0 animate-fade-up animate-delay-200">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <p className="font-body font-semibold text-sm text-ink">Filters</p>
                {activeCount > 0 && (
                  <button onClick={clearFilters} className="font-mono text-xs text-amber-dark hover:underline">
                    Clear ({activeCount})
                  </button>
                )}
              </div>

              {/* Job Type */}
              <div className="mb-6">
                <p className="font-mono text-xs text-slate-mid uppercase tracking-wider mb-3">Type</p>
                <div className="space-y-2">
                  {JOB_TYPES.map(({ label, value }) => (
                    <label key={value} className="flex items-center gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => setFilter("type", filters.type === value ? "" : value)}
                        className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                          filters.type === value
                            ? "bg-amber border-amber"
                            : "border-slate-soft group-hover:border-amber"
                        }`}
                      >
                        {filters.type === value && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="font-body text-sm text-slate-dark group-hover:text-ink">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <p className="font-mono text-xs text-slate-mid uppercase tracking-wider mb-3">Category</p>
                <div className="space-y-2">
                  {CATEGORIES.map(c => (
                    <label key={c} className="flex items-center gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => setFilter("category", filters.category === c ? "" : c)}
                        className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                          filters.category === c
                            ? "bg-amber border-amber"
                            : "border-slate-soft group-hover:border-amber"
                        }`}
                      >
                        {filters.category === c && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="font-body text-sm text-slate-dark group-hover:text-ink">{c}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── Job grid ─────────────────────────────── */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <p className="font-mono text-xs text-slate-mid">
                {loading ? "Loading…" : `${total} role${total !== 1 ? "s" : ""} found`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)
                : jobs.length > 0
                  ? jobs.map(job => <JobCard key={job.id} job={job} />)
                  : (
                    <div className="col-span-2 text-center py-20 text-slate-mid font-body">
                      <p className="text-4xl mb-3">🔍</p>
                      <p className="font-semibold text-ink mb-1">No jobs found</p>
                      <p className="text-sm">Try adjusting your filters or search term.</p>
                    </div>
                  )
              }
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: pages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFilters(p => ({ ...p, page: i + 1 }))}
                    className={`w-9 h-9 font-mono text-sm rounded-sm border-2 transition-all duration-200 ${
                      filters.page === i + 1
                        ? "bg-ink text-cream border-ink"
                        : "border-slate-soft text-slate-mid hover:border-ink hover:text-ink"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}