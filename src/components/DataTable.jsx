import React from "react";

const DataTable = ({ columns, data }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-edge">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-mist text-xs uppercase tracking-[0.2em] text-ink/60">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 font-semibold">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={row.id ?? row.issue_id ?? idx} className="border-t border-primary/10">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 align-top text-ink/80">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
