import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { isValidEmail } from "../utils/helpers";

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  // RegisterRequest DTO: name, email, password, role
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "JOBSEEKER",   // SEEKER | EMPLOYER
  });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim())            e.name    = "Full name is required";
    if (!form.email)                  e.email   = "Email is required";
    else if (!isValidEmail(form.email)) e.email = "Enter a valid email";
    if (!form.password)               e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: "" }));
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      await register(payload);
      navigate("/dashboard");
    } catch (err) {
      setApiError(err?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <p className="section-label mb-2">Join Jobbr</p>
          <h1 className="heading-display text-4xl">Create account</h1>
          <p className="font-body text-slate-mid mt-2">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-dark font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Role toggle */}
        <div className="flex bg-slate-soft rounded-sm p-1 mb-6 animate-fade-up">
          {[["JOBSEEKER", "I'm looking for work"], ["EMPLOYER", "I'm hiring"]].map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setForm(p => ({ ...p, role: val }))}
              className={`flex-1 py-2.5 font-body text-sm font-medium rounded-sm transition-all duration-200 ${
                form.role === val
                  ? "bg-ink text-cream shadow-sm"
                  : "text-slate-mid hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-up animate-delay-100" noValidate>
          {apiError && (
            <div className="bg-red-50 border border-red-200 text-red-700 font-body text-sm px-4 py-3 rounded-sm">
              {apiError}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="font-body text-sm font-medium text-ink block mb-1.5">Full name</label>
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={form.name}
              onChange={handleChange}
              className={`input-field ${errors.name ? "border-red-400" : ""}`}
            />
            {errors.name && <p className="font-mono text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="font-body text-sm font-medium text-ink block mb-1.5">Email address</label>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={`input-field ${errors.email ? "border-red-400" : ""}`}
            />
            {errors.email && <p className="font-mono text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="font-body text-sm font-medium text-ink block mb-1.5">Password</label>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
              className={`input-field ${errors.password ? "border-red-400" : ""}`}
            />
            {errors.password && <p className="font-mono text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="font-body text-sm font-medium text-ink block mb-1.5">Confirm password</label>
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange}
              className={`input-field ${errors.confirmPassword ? "border-red-400" : ""}`}
            />
            {errors.confirmPassword && <p className="font-mono text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full text-base py-3">
            {loading ? "Creating account…" : "Create account"}
          </button>

          <p className="font-mono text-xs text-slate-mid text-center">
            By registering you agree to our Terms of Service and Privacy Policy.
          </p>
        </form>
      </div>
    </div>
  );
}