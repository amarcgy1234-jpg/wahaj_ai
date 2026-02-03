import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../services/auth.jsx";

const navStyles =
  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition";

const Sidebar = () => {
  const { role } = useAuth();

  const engineerLinks = [
    { to: "/engineer", label: "Project Dashboard" },
    { to: "/engineer/validation", label: "Issue Validation" },
    { to: "/reports", label: "Reports" }
  ];

  const adminLinks = [
    { to: "/admin", label: "Governance Overview" },
    { to: "/admin/projects", label: "All Projects" },
    { to: "/reports", label: "Reports" }
  ];

  const links = role === "admin" ? adminLinks : engineerLinks;

  return (
    <aside className="flex w-full flex-col gap-6 border-b border-primary/10 bg-white px-6 py-6 md:h-full md:border-b-0 md:border-r md:py-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
          WAHAJ AI
        </p>
        <h2 className="font-display text-xl text-ink">PV Compliance</h2>
      </div>
      <nav className="flex flex-wrap gap-2 md:flex-col">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                navStyles,
                isActive
                  ? "bg-primary text-white shadow-soft"
                  : "text-ink/70 hover:bg-mist hover:text-primary"
              ].join(" ")
            }
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="rounded-2xl border border-primary/10 bg-mist p-4 text-xs text-ink/70 md:mt-auto">
        <p className="font-semibold text-ink">Workflow Status</p>
        <p>Phase 1-3 active. Phase 4 governance in review.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
