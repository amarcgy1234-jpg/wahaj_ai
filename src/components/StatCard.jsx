import React from "react";

const StatCard = ({ label, value, meta }) => {
  return (
    <div className="card-hover rounded-2xl border border-primary/10 bg-white p-5 shadow-edge">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">{label}</p>
      <p className="mt-2 font-display text-2xl text-ink">{value}</p>
      {meta ? <p className="mt-2 text-xs text-ink/60">{meta}</p> : null}
    </div>
  );
};

export default StatCard;
