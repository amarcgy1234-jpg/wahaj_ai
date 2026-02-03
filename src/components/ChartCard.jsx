import React from "react";

const ChartCard = ({ title, subtitle, data, formatValue }) => {
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="card-hover rounded-2xl border border-primary/10 bg-white p-5 shadow-edge">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg text-ink">{title}</h3>
          {subtitle ? <p className="text-xs text-ink/60">{subtitle}</p> : null}
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {data.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-xs text-ink/70">
              <span>{item.label}</span>
              <span>{formatValue ? formatValue(item.value) : item.value}</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-mist">
              <div
                className="h-2 rounded-full bg-primary"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartCard;
