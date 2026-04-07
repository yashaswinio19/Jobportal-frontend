import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { isValidEmail } from "../utils/helpers";

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  // LoginRequest DTO fields
  const [form, setForm]     = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.email)               e.email    = "Email is required";
    else if (!isValidEmail(form.email)) e.email = "Enter a valid email";
    if (!form.password)            e.password = "Password is required";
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
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setApiError(err?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <p className="section-label mb-2">Welcome back</p>
          <h1 className="heading-display text-4xl">Sign in</h1>
          <p className="font-body text-slate-mid mt-2">
            Don't have an account?{" "}
            <Link to="/register" className="text-amber-dark font-medium hover:underline">
              Register free
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-up animate-delay-100" noValidate>
          {apiError && (
            <div className="bg-red-50 border border-red-200 text-red-700 font-body text-sm px-4 py-3 rounded-sm">
              {apiError}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="font-body text-sm font-medium text-ink block mb-1.5">
              Email address
            </label>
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
            <label className="font-body text-sm font-medium text-ink block mb-1.5">
              Password
            </label>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              className={`input-field ${errors.password ? "border-red-400" : ""}`}
            />
            {errors.password && <p className="font-mono text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full text-base py-3">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-slate-soft" />
          <span className="font-mono text-xs text-slate-mid">or continue with</span>
          <div className="flex-1 border-t border-slate-soft" />
        </div>

        {/* OAuth placeholder */}
        <button className="w-full border-2 border-slate-soft rounded-sm py-3 font-body text-sm font-medium text-slate-dark hover:border-ink transition-colors duration-200 flex items-center justify-center gap-2">
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  );
}