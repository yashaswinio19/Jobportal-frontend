import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { jobService } from "../services/jobService";
import { isValidPhone } from "../utils/helpers";

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resumeUrl: "",
  });

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        setError("Failed to load job details.");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isValidPhone(form.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setSubmitting(true);
      await jobService.applyForJob(id, form);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      setError(err?.response?.data?.message || "Application failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="page-wrapper container-main">Loading...</div>;
  if (!job)    return <div className="page-wrapper container-main">Job not found.</div>;

  return (
    <div className="page-wrapper">
      <div className="container-main py-12 max-w-2xl">

        <Link to={`/jobs/${id}`} className="btn-ghost mb-6 inline-block">
          ← Back to Job
        </Link>

        <h1 className="heading-display text-3xl mb-1">Apply for {job.title}</h1>
        <p className="text-slate-mid font-body mb-8">{job.company} · {job.location}</p>

        {success && (
          <div className="card bg-green-50 border-green-200 text-green-800 mb-6">
            Application submitted! Redirecting to dashboard...
          </div>
        )}

        {error && (
          <div className="card bg-red-50 border-red-200 text-red-700 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="section-label mb-2 block">Full Name</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="section-label mb-2 block">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="jane@example.com"
            />
          </div>

          <div>
            <label className="section-label mb-2 block">Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label className="section-label mb-2 block">Resume URL</label>
            <input
              type="url"
              name="resumeUrl"
              value={form.resumeUrl}
              onChange={handleChange}
              className="input-field"
              placeholder="https://drive.google.com/your-resume"
            />
          </div>

          <div>
            <label className="section-label mb-2 block">Cover Letter</label>
            <textarea
              name="coverLetter"
              value={form.coverLetter}
              onChange={handleChange}
              rows={5}
              className="input-field resize-none"
              placeholder="Tell them why you're a great fit..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting || success}
            className="btn-primary w-full mt-2"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}