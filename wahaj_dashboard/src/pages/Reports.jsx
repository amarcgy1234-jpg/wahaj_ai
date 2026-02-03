import React, { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import { api } from "../services/api.js";

const Reports = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.getProject().then((data) => api.getReports(data.project_id).then(setReport));
  }, []);

  return (
    <DashboardLayout
      title="Reports Center"
      subtitle="Generate compliance documentation for internal and external stakeholders."
    >
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-edge">
          <h2 className="font-display text-lg text-ink">Available Reports</h2>
          <p className="text-sm text-ink/60">
            PDF packages are generated from the latest compliance analysis and validation results.
          </p>
          <div className="mt-6 grid gap-4">
            {[
              {
                title: "Technical Compliance Report",
                description: "Detailed issue mapping, code references, and validation summary."
              },
              {
                title: "Executive Summary",
                description: "High-level compliance scorecard and governance insights."
              }
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-primary/10 p-5">
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="text-xs text-ink/60">{item.description}</p>
                <button
                  type="button"
                  className="mt-4 rounded-full border border-primary/20 px-4 py-2 text-xs font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-primary/10 bg-mist p-6 shadow-edge">
          <h2 className="font-display text-lg text-ink">Report Status</h2>
          <p className="text-sm text-ink/60">Current project context.</p>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white px-4 py-3">
              <span className="text-ink/70">Project ID</span>
              <span className="font-semibold text-ink">{report?.project_id ?? "-"}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white px-4 py-3">
              <span className="text-ink/70">Last refresh</span>
              <span className="font-semibold text-ink">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-primary/20 p-4 text-xs text-ink/60">
            Download links will activate once report generation is connected to the backend.
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
};

export default Reports;
