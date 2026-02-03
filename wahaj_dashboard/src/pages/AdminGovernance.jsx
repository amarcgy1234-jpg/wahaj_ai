import React, { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import DataTable from "../components/DataTable.jsx";
import ChartCard from "../components/ChartCard.jsx";
import { api } from "../services/api.js";

const AdminGovernance = () => {
  const [project, setProject] = useState(null);
  const [governance, setGovernance] = useState(null);

  useEffect(() => {
    api.getProject().then(setProject);
    api.getGovernanceSummary().then(setGovernance);
  }, []);

  const flaggedIssues = useMemo(() => {
    if (!project) return [];
    return project.mapped_issues.filter((issue) => issue.status === "Flagged");
  }, [project]);

  const flaggedColumns = useMemo(
    () => [
      { key: "issue_id", label: "Issue" },
      { key: "category", label: "Category" },
      { key: "severity", label: "Severity" },
      { key: "location", label: "Location" },
      { key: "code_ref", label: "Code Ref" }
    ],
    []
  );

  return (
    <DashboardLayout
      title="Admin Governance Portal"
      subtitle="Monitor compliance trends, issue density, and validation alignment."
    >
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Portfolio Compliance"
          value={project?.compliance_results?.score ?? "-"}
          meta="Latest project score"
        />
        <StatCard
          label="Agreement Ratio"
          value={
            governance?.agreement_ratio?.length
              ? `${Math.round(governance.agreement_ratio.at(-1).value * 100)}%`
              : "-"
          }
          meta="Engineer vs AI alignment"
        />
        <StatCard
          label="Flagged Issues"
          value={flaggedIssues.length}
          meta="Requires admin review"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <ChartCard
          title="Compliance Trends"
          subtitle="Monthly weighted score"
          data={governance?.compliance_trend ?? []}
          formatValue={(value) => `${value}%`}
        />
        <ChartCard
          title="Issue Density"
          subtitle="By installation zone"
          data={governance?.issue_density ?? []}
        />
        <ChartCard
          title="Agreement Ratio"
          subtitle="Validation alignment"
          data={governance?.agreement_ratio ?? []}
          formatValue={(value) => `${Math.round(value * 100)}%`}
        />
      </section>

      <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
        <h2 className="font-display text-lg text-ink">Flagged Issues Review</h2>
        <p className="text-sm text-ink/60">
          Items flagged by engineers for governance escalation.
        </p>
        <div className="mt-6">
          {flaggedIssues.length ? (
            <DataTable columns={flaggedColumns} data={flaggedIssues} />
          ) : (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-mist p-6 text-sm text-ink/70">
              No flagged issues in the current project.
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
};

export default AdminGovernance;
