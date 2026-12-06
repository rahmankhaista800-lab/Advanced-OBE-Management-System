import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
export default function AppLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="main-shell">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="main-content">
          <Outlet />
        </main>
        <footer className="page-footer">
          © 2026 OBE Management System{" "}
          <span>Department of Software Engineering</span>
        </footer>
      </div>
    </div>
  );
}
