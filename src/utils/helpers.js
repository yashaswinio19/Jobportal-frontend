// ── Date helpers ──────────────────────────────────────
export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins  < 1)  return "Just now";
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 7)  return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export function formatDate(dateStr, opts = {}) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    ...opts,
  });
}

// ── String helpers ────────────────────────────────────
export function truncate(str, max = 120) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max).trimEnd() + "…";
}

export function capitalize(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(str = "") {
  return str.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

// ── Salary helpers ────────────────────────────────────
export function formatSalary(min, max, currency = "₹") {
  const fmt = (n) =>
    n >= 100000
      ? `${currency}${(n / 100000).toFixed(1)}L`
      : `${currency}${(n / 1000).toFixed(0)}K`;
  if (!min && !max) return "Negotiable";
  if (!max) return `${fmt(min)}+`;
  if (!min) return `Up to ${fmt(max)}`;
  return `${fmt(min)} – ${fmt(max)}`;
}

// ── Validation helpers ────────────────────────────────
// src/utils/helpers.js
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
// src/utils/helpers.js
export const isValidPhone = (phone) => /^[+\d][\d\s\-()]{7,14}$/.test(phone);
// ── Class helper (like clsx) ──────────────────────────
export function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

// ── Local storage helpers ─────────────────────────────
export function getLS(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function setLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}