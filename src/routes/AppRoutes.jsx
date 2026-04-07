import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import Home       from "../pages/Home";
import Login      from "../pages/Login";
import Register   from "../pages/Register";
import Jobs       from "../pages/Jobs";
import JobDetails from "../pages/JobDetails";
import ApplyJob   from "../pages/Applyob";
import Dashboard  from "../pages/Dashboard";
import NotFound   from "../pages/NotFound";
import Loader     from "../components/Loader";

function PrivateRoute({ children }) {
  const { isAuth, loading } = useAuth();
  if (loading) return <Loader fullscreen />;
  return isAuth ? children : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const { isAuth, loading } = useAuth();
  if (loading) return <Loader fullscreen />;
  return !isAuth ? children : <Navigate to="/dashboard" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"           element={<Home />} />
      <Route path="/jobs"       element={<Jobs />} />
      <Route path="/jobs/:id"   element={<JobDetails />} />

      <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

      <Route path="/jobs/:id/apply" element={<PrivateRoute><ApplyJob /></PrivateRoute>} />
      <Route path="/dashboard"      element={<PrivateRoute><Dashboard /></PrivateRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}