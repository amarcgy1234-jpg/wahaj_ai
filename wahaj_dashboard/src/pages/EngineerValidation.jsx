import React, { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import DataTable from "../components/DataTable.jsx";
import { api } from "../services/api.js";

const statusStyles = {
  Confirmed: "bg-primary/10 text-primary",
  Rejected: "bg-warning/10 text-warning",
  Flagged: "bg-secondary/10 text-secondary",
  Open: "bg-mist text-ink/70"
};

const EngineerValidation = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.getProject().then((data) => setIssues(data.mapped_issues));
  }, []);

  const updateStatus = (issueId, status) => {
    setIssues((prev) =>
      prev.map((issue) => (issue.issue_id === issueId ? { ...issue, status } : issue))
    );
  };

  const columns = useMemo(
    () => [
      { key: "issue_id", label: "Issue" },
      { key: "category", label: "Category" },
      { key: "severity", label: "Severity" },
      { key: "location", label: "Location" },
      {
        key: "status",
        label: "Status",
        render: (row) => (
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[row.status]}`}>
            {row.status}
          </span>
        )
      },
      {
        key: "actions",
        label: "Validation",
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
      title="Engineer Issue Validation"
      subtitle="Confirm, reject, or flag extracted issues before governance review."
    >
      <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
        <h2 className="font-display text-lg text-ink">Validation Queue</h2>
        <p className="text-sm text-ink/60">
          Actions update the current review session. Changes are stored locally only.
        </p>
        <div className="mt-6">
          <DataTable columns={columns} data={issues} />
        </div>
      </section>
    </DashboardLayout>
  );
};

export default EngineerValidation;
