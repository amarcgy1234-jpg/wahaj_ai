import React, { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import DataTable from "../components/DataTable.jsx";
import { api } from "../services/api.js";

const ProjectDetail = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.listProjects().then(setProjects);
  }, []);

  const columns = useMemo(
    () => [
      { key: "project_id", label: "Project ID" },
      {
        key: "compliance_score",
        label: "Compliance Score",
        render: (row) => (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {row.compliance_score}
          </span>
        )
      }
    ],
    []
  );

  return (
    <DashboardLayout
      title="All Projects"
      subtitle="Portfolio view of PV compliance reviews."
    >
      <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
        <h2 className="font-display text-lg text-ink">Project Registry</h2>
        <p className="text-sm text-ink/60">
          Governance access to ongoing and completed project analyses.
        </p>
        <div className="mt-6">
          <DataTable columns={columns} data={projects} />
        </div>
      </section>
    </DashboardLayout>
  );
};

export default ProjectDetail;
