import React, { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import DataTable from "../components/DataTable.jsx";
import ThreeDViewer from "../components/ThreeDViewer.jsx";
import { api } from "../services/api.js";

const Dashboard = () => {
  const [project, setProject] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadProject = async () => {
    setLoading(true);
    const data = await api.runAnalysis();
    setProject(data);
    setIssues(data.mapped_issues);
    setLoading(false);
  };

  useEffect(() => {
    api.getProject().then((data) => {
      setProject(data);
      setIssues(data.mapped_issues);
    });
  }, []);

  const updateStatus = (issueId, status) => {
    setIssues((prev) =>
      prev.map((issue) => (issue.issue_id === issueId ? { ...issue, status } : issue))
    );
  };

  const issueColumns = useMemo(
    () => [
      { key: "issue_id", label: "Issue ID" },
      { key: "category", label: "Category" },
      { key: "severity", label: "Severity" },
      { key: "location", label: "Location" },
      { key: "code_ref", label: "Code Ref" },
      { key: "description", label: "Description" },
      {
        key: "status",
        label: "Status",
        render: (row) => (
          <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/70">
            {row.status}
          </span>
        )
      },
      {
        key: "actions",
        label: "Validate",
        render: (row) => (
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Confirm", value: "Confirmed" },
              { label: "Reject", value: "Rejected" },
              { label: "Flag", value: "Flagged" }
            ].map((action) => (
              <button
                key={action.value}
                type="button"
                onClick={() => updateStatus(row.issue_id, action.value)}
                className="rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
              >
                {action.label}
              </button>
            ))}
          </div>
        )
      }
    ],
    []
  );

  return (
    <DashboardLayout
      title="Engineer Project Dashboard"
      subtitle="Create new PV compliance reviews, upload evidence, and run Phase 1 analysis."
    >
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
            <h2 className="font-display text-lg text-ink">Create Project</h2>
            <p className="text-sm text-ink/60">
              Register incoming PV design packages and initialize compliance tracking.
            </p>
            <form className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Project Name
                </label>
                <input
                  type="text"
                  placeholder="PV Retrofit - Riyadh"
                  className="mt-2 w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Project ID
                </label>
                <input
                  type="text"
                  placeholder="PRJ-1001"
                  className="mt-2 w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Region
                </label>
                <input
                  type="text"
                  placeholder="Riyadh"
                  className="mt-2 w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Target Commissioning
                </label>
                <input
                  type="date"
                  className="mt-2 w-full rounded-2xl border border-primary/15 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </form>
          </div>
          <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
            <h2 className="font-display text-lg text-ink">Upload Evidence</h2>
            <p className="text-sm text-ink/60">
              Supported formats: PDF, DWG, XLS. Store files for extraction.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { label: "Electrical Drawings", accept: ".pdf,.dwg" },
                { label: "Structural Packages", accept: ".pdf,.dwg" },
                { label: "Bill of Materials", accept: ".xls,.xlsx" }
              ].map((item) => (
                <label
                  key={item.label}
                  className="flex h-28 cursor-pointer flex-col justify-between rounded-2xl border border-dashed border-primary/30 bg-mist p-4 text-xs text-ink/60"
                >
                  <span className="font-semibold text-ink">{item.label}</span>
                  <input type="file" accept={item.accept} className="text-xs" />
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={loadProject}
              className="mt-6 rounded-2xl bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-accent"
            >
              {loading ? "Running Analysis..." : "Run Phase 1 Analysis"}
            </button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
            <h2 className="font-display text-lg text-ink">Extraction Summary</h2>
            <div className="mt-4 grid gap-4">
              {project?.compliance_results?.summary?.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-primary/10 px-4 py-3 text-sm"
                >
                  <span className="text-ink/70">{item.label}</span>
                  <span className="font-semibold text-ink">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <StatCard
              label="Compliance Score"
              value={project?.compliance_results?.score ?? "-"}
              meta="Phase 1"
            />
            <StatCard
              label="Mapped Issues"
              value={project?.mapped_issues.length ?? 0}
              meta="Detected in Phase 2"
            />
          </div>
          <ThreeDViewer />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg text-ink">Compliance Issues</h2>
            <p className="text-sm text-ink/60">
              Review issues extracted from the design package.
            </p>
          </div>
        </div>
        {project ? <DataTable columns={issueColumns} data={issues} /> : null}
      </section>
    </DashboardLayout>
  );
};

export default Dashboard;
