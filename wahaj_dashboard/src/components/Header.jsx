import React from "react";
import { useAuth } from "../services/auth.jsx";

const roleLabels = {
  engineer: "Engineer Portal",
  admin: "Admin Governance"
};

const Header = ({ title, subtitle }) => {
  const { role, logout } = useAuth();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-primary/10 bg-white/80 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
          {roleLabels[role] ?? "WAHAJ AI"}
        </p>
        <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
        {subtitle ? <p className="text-sm text-ink/70">{subtitle}</p> : null}
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-full border border-primary/15 bg-mist px-3 py-1 text-xs font-semibold text-primary">
          Role: {role}
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:border-primary hover:bg-primary hover:text-white"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
};

export default Header;
