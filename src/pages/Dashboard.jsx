import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { jobService } from "../services/jobService";
import { timeAgo, formatDate } from "../utils/helpers";
import Loader from "../components/Loader";

const STATUS_STYLES = {
  PENDING:  "bg-yellow-50 text-yellow-700 border-yellow-200",
  REVIEWED: "bg-blue-50 text-blue-700 border-blue-200",
  ACCEPTED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  REJECTED: "bg-red-50 text-red-700 border-red-200",
};

// ── Seeker Dashboard ──────────────────────────────────────────────────────────
function SeekerDashboard({ user }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    jobService.getMyApplications()
      .then(setApplications)
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total:    applications.length,
    pending:  applications.filter(a => a.status === "PENDING").length,
    accepted: applications.filter(a => a.status === "ACCEPTED").length,
    reviewed: applications.filter(a => a.status === "REVIEWED").length,
  };

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          ["Total Applied",   stats.total,    "text-ink"],
          ["Pending",         stats.pending,  "text-yellow-600"],
          ["Under Review",    stats.reviewed, "text-blue-600"],
          ["Accepted",        stats.accepted, "text-emerald-600"],
        ].map(([label, val, color]) => (
          <div key={label} className="bg-white border border-slate-soft rounded-sm p-5">
            <p className={`font-display font-bold text-3xl ${color}`}>{val}</p>
            <p className="font-mono text-xs text-slate-mid mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Applications list */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-xl">My Applications</h2>
          <Link to="/jobs" className="btn-primary text-sm py-2">Browse jobs →</Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader size="md" text="Loading applications…" /></div>
        ) : applications.length === 0 ? (
          <div className="bg-white border border-slate-soft rounded-sm p-12 text-center">
            <p className="text-4xl mb-3">📋</p>
            <p className="font-semibold text-ink mb-1">No applications yet</p>
            <p className="font-body text-sm text-slate-mid mb-6">Start applying to jobs you're interested in.</p>
            <Link to="/jobs" className="btn-primary">Explore jobs</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              // ApplicationResponse DTO: id, jobId, jobTitle, company, status, appliedAt, coverLetter, resumeUrl, phone
              <div key={app.id || app._id} className="bg-white border border-slate-soft rounded-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="font-body font-semibold text-ink truncate">
                        {app.jobTitle || app.job?.title || "Untitled Job"}
                      </p>
                      <p className="font-body text-sm text-slate-mid">{app.company || app.job?.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="font-mono text-xs text-slate-mid">
                      Applied {timeAgo(app.appliedAt || app.createdAt)}
                    </span>
                    {app.phone && (
                      <span className="font-mono text-xs text-slate-mid">{app.phone}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`font-mono text-xs px-3 py-1 rounded-sm border ${STATUS_STYLES[app.status] || STATUS_STYLES.PENDING}`}>
                    {app.status || "PENDING"}
                  </span>
                  <Link to={`/jobs/${app.jobId || app.job?._id}`} className="font-mono text-xs text-amber-dark hover:underline">
                    View job →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Employer Dashboard ────────────────────────────────────────────────────────
function EmployerDashboard({ user }) {
  const [jobs, setJobs]         = useState([]);
  const [stats, setStats]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);

  // JobRequest DTO fields: title, description, company, location, type, category, salary{min,max,currency}, requirements, deadline
  const [jobForm, setJobForm] = useState({
    title: "", description: "", company: "", location: "",
    type: "Full-time", category: "Engineering",
    salaryMin: "", salaryMax: "", requirements: "", deadline: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError]   = useState("");

  useEffect(() => {
    Promise.all([
      jobService.getJobs({ employerId: user?.id }),
      jobService.getDashboardStats().catch(() => null),
    ]).then(([jobData, statsData]) => {
      setJobs(jobData.jobs || []);
      setStats(statsData);
    }).finally(() => setLoading(false));
  }, []);

  const handleJobChange = (e) =>
    setJobForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!jobForm.title || !jobForm.description || !jobForm.company) {
      setFormError("Title, description, and company are required.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        title: jobForm.title,
        description: jobForm.description,
        company: jobForm.company,
        location: jobForm.location,
        type: jobForm.type,
        category: jobForm.category,
        salary: { min: +jobForm.salaryMin || 0, max: +jobForm.salaryMax || 0, currency: "₹" },
        requirements: jobForm.requirements.split("\n").filter(Boolean),
        deadline: jobForm.deadline || undefined,
      };
      const newJob = await jobService.createJob(payload);
      setJobs(p => [newJob, ...p]);
      setShowForm(false);
      setJobForm({ title:"",description:"",company:"",location:"",type:"Full-time",category:"Engineering",salaryMin:"",salaryMax:"",requirements:"",deadline:"" });
    } catch (err) {
      setFormError(err?.message || "Failed to post job.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {[
          ["Jobs Posted",       jobs.length,             "text-ink"],
          ["Total Applications", stats?.totalApplications ?? "—", "text-blue-600"],
          ["Hired",             stats?.hired ?? "—",     "text-emerald-600"],
        ].map(([label, val, color]) => (
          <div key={label} className="bg-white border border-slate-soft rounded-sm p-5">
            <p className={`font-display font-bold text-3xl ${color}`}>{val}</p>
            <p className="font-mono text-xs text-slate-mid mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Post job button */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-semibold text-xl">My Job Listings</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2">
          {showForm ? "Cancel" : "+ Post a job"}
        </button>
      </div>

      {/* Post job form — JobRequest DTO */}
      {showForm && (
        <form onSubmit={handlePostJob} className="bg-white border border-slate-soft rounded-sm p-6 mb-6 space-y-4">
          <h3 className="font-display font-semibold text-lg">New Job Listing</h3>
          {formError && <p className="font-mono text-xs text-red-500">{formError}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-body text-sm font-medium block mb-1">Job title *</label>
              <input name="title" value={jobForm.title} onChange={handleJobChange} placeholder="e.g. Senior React Developer" className="input-field" />
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Company *</label>
              <input name="company" value={jobForm.company} onChange={handleJobChange} placeholder="Company name" className="input-field" />
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Location</label>
              <input name="location" value={jobForm.location} onChange={handleJobChange} placeholder="e.g. Hyderabad / Remote" className="input-field" />
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Job type</label>
              <select name="type" value={jobForm.type} onChange={handleJobChange} className="input-field">
                {["Full-time","Part-time","Remote","Contract","Internship"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Category</label>
              <select name="category" value={jobForm.category} onChange={handleJobChange} className="input-field">
                {["Engineering","Design","Marketing","Finance","Product","Data","DevOps","HR"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Application deadline</label>
              <input name="deadline" type="date" value={jobForm.deadline} onChange={handleJobChange} className="input-field" />
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Min salary (₹)</label>
              <input name="salaryMin" type="number" value={jobForm.salaryMin} onChange={handleJobChange} placeholder="e.g. 600000" className="input-field" />
            </div>
            <div>
              <label className="font-body text-sm font-medium block mb-1">Max salary (₹)</label>
              <input name="salaryMax" type="number" value={jobForm.salaryMax} onChange={handleJobChange} placeholder="e.g. 1200000" className="input-field" />
            </div>
          </div>
          <div>
            <label className="font-body text-sm font-medium block mb-1">Description *</label>
            <textarea name="description" rows={4} value={jobForm.description} onChange={handleJobChange} placeholder="Describe the role, responsibilities…" className="input-field resize-none" />
          </div>
          <div>
            <label className="font-body text-sm font-medium block mb-1">Requirements (one per line)</label>
            <textarea name="requirements" rows={4} value={jobForm.requirements} onChange={handleJobChange} placeholder={"3+ years React experience\nStrong TypeScript skills"} className="input-field resize-none font-mono text-sm" />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary py-2.5">
            {submitting ? "Posting…" : "Post job"}
          </button>
        </form>
      )}

      {/* Job listings */}
      {loading ? (
        <div className="flex justify-center py-12"><Loader size="md" text="Loading listings…" /></div>
      ) : jobs.length === 0 ? (
        <div className="bg-white border border-slate-soft rounded-sm p-12 text-center">
          <p className="text-4xl mb-3">📢</p>
          <p className="font-semibold text-ink mb-1">No jobs posted yet</p>
          <p className="font-body text-sm text-slate-mid">Post your first job to start receiving applications.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map(job => (
            <div key={job._id} className="bg-white border border-slate-soft rounded-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-body font-semibold text-ink">{job.title}</p>
                <p className="font-body text-sm text-slate-mid">{job.location} · {job.type}</p>
                <p className="font-mono text-xs text-slate-mid mt-1">Posted {timeAgo(job.postedAt)}</p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <Link to={`/jobs/${job._id}`} className="font-mono text-xs text-amber-dark hover:underline">View →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Dashboard page ───────────────────────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth();
  const isEmployer = user?.role === "EMPLOYER";

  return (
    <div className="page-wrapper py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <p className="section-label mb-2">
            {isEmployer ? "Employer" : "Job Seeker"} Dashboard
          </p>
          <h1 className="heading-display text-4xl">
            Welcome back, {user?.name?.split(" ")[0] || "there"}<span className="text-amber-DEFAULT">.</span>
          </h1>
          <p className="font-body text-slate-mid mt-2">
            {isEmployer
              ? "Manage your job listings and review incoming applications."
              : "Track your applications and discover new opportunities."
            }
          </p>
        </div>

        <div className="animate-fade-up animate-delay-100">
          {isEmployer
            ? <EmployerDashboard user={user} />
            : <SeekerDashboard user={user} />
          }
        </div>
      </div>
    </div>
  );
}