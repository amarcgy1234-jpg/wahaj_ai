import React from "react";

const ThreeDViewer = ({ title = "3D Issue Viewer" }) => {
  return (
    <div className="rounded-3xl border border-primary/10 bg-mist p-6 shadow-edge">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-ink">{title}</h3>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Phase 2
        </span>
      </div>
      <div className="mt-6 grid place-items-center rounded-2xl border border-dashed border-primary/30 bg-white p-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-ink">3D map placeholder</p>
          <p className="text-xs text-ink/60">
            Issue overlays and mesh visualization will stream here once the 3D API is connected.
          </p>
          <div className="mt-6 h-36 w-64 rounded-2xl border border-primary/10 bg-gradient-to-br from-white via-mist to-white shadow-soft" />
        </div>
      </div>
    </div>
  );
};

export default ThreeDViewer;
