import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./services/auth.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EngineerValidation from "./pages/EngineerValidation.jsx";
import AdminGovernance from "./pages/AdminGovernance.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Reports from "./pages/Reports.jsx";

const ProtectedRoute = ({ allowed, children }) => {
  const { role } = useAuth();

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (allowed && !allowed.includes(role)) {
    return <Navigate to={role === "admin" ? "/admin" : "/engineer"} replace />;
  }

  return children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<Login />} />

    <Route
      path="/engineer"
      element={
        <ProtectedRoute allowed={["engineer"]}>
          <Dashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/engineer/validation"
      element={
        <ProtectedRoute allowed={["engineer"]}>
          <EngineerValidation />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin"
      element={
        <ProtectedRoute allowed={["admin"]}>
          <AdminGovernance />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/projects"
      element={
        <ProtectedRoute allowed={["admin"]}>
          <ProjectDetail />
        </ProtectedRoute>
      }
    />

    <Route
      path="/reports"
      element={
        <ProtectedRoute allowed={["engineer", "admin"]}>
          <Reports />
        </ProtectedRoute>
      }
    />

    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

const App = () => (
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;
