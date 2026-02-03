import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../services/auth.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("engineer");

  const handleSubmit = (event) => {
    event.preventDefault();
    login(role);
    navigate(role === "admin" ? "/admin" : "/engineer");
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="grid min-h-screen place-items-center bg-white">
        <div className="absolute inset-0 grid-fade" />
        <div className="relative z-10 w-full max-w-4xl px-6">
          <div className="glass-panel grid gap-10 rounded-[32px] p-10 shadow-soft md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                WAHAJ AI Platform
              </p>
              <h1 className="font-display text-3xl text-ink">
                PV Compliance & Auditing Control Room
              </h1>
              <p className="text-sm text-ink/70">
                Sign in to review project compliance, validate mapped issues, and generate governance
                reports for Saudi Arabia PV deployments.
              </p>
              <div className="rounded-2xl border border-primary/10 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Active Phases
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-ink/70">
                  <div className="rounded-xl border border-primary/10 px-3 py-2">Phase 1 Analysis</div>
                  <div className="rounded-xl border border-primary/10 px-3 py-2">Phase 2 3D Mapping</div>
                  <div className="rounded-xl border border-primary/10 px-3 py-2">Phase 3 Validation</div>
                  <div className="rounded-xl border border-primary/10 px-3 py-2">Phase 4 Governance</div>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Role</p>
                <div className="mt-3 flex gap-3">
                  {[
                    { id: "engineer", label: "Engineer" },
                    { id: "admin", label: "Admin" }
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setRole(option.id)}
                      className={`flex-1 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                        role === option.id
                          ? "border-primary bg-primary text-white"
                          : "border-primary/15 bg-white text-ink/70 hover:border-primary"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="name@wahaj.ai"
                  className="w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Access Code
                </label>
                <input
                  type="password"
                  placeholder="********"
                  className="w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-accent"
              >
                Enter Control Room
              </button>
              <p className="text-xs text-ink/60">
                Dummy authentication only. No backend connection required for this preview.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
