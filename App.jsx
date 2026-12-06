import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import {
  ProgramSetup,
  Courses,
  Mapping,
  Assessments,
  Rubrics,
  Attainment,
  Indirect,
  EFolders,
  CQI,
  Reports,
  UsersPage,
} from "./pages/ModulePages";

function isLoggedIn() {
  return localStorage.getItem("obe_demo_logged_in") === "true";
}

function ProtectedLayout() {
  return isLoggedIn() ? <AppLayout /> : <Navigate to="/login" replace />;
}

function NotFound() {
  return (
    <div className="card">
      <h2>Page not found</h2>
      <p className="muted">The requested page does not exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to={isLoggedIn() ? "/dashboard" : "/login"} replace />
        }
      />
      <Route
        path="/login"
        element={
          isLoggedIn() ? <Navigate to="/dashboard" replace /> : <Login />
        }
      />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/program-setup" element={<ProgramSetup />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/mapping" element={<Mapping />} />
        <Route path="/assessments" element={<Assessments />} />
        <Route path="/rubrics" element={<Rubrics />} />
        <Route path="/attainment" element={<Attainment />} />
        <Route path="/indirect-assessment" element={<Indirect />} />
        <Route path="/e-folders" element={<EFolders />} />
        <Route path="/esar-cqi" element={<CQI />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/users" element={<UsersPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
