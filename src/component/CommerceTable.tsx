import type { ReactNode } from "react";
import "./CommerceTable.css";

export function CommerceTable({
  label,
  headings,
  children,
}: {
  label: string;
  headings: readonly string[];
  children: ReactNode;
}) {
  return (
    <div className="page-stack">
      <div className="page-panel page-table-wrap commerce-list">
        <table className="page-table" aria-label={label}>
          <thead>
            <tr>
              {headings.map((heading) => (
                <th key={heading} scope="col">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}
