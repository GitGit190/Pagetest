import type { ReactNode } from "react";
import "./CommerceTable.css";

export function CommerceTable({
  label,
  headings,
  headingAs: Heading,
  children,
}: {
  label: string;
  headings: readonly string[];
  headingAs?: "h5";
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
                  {Heading ? <Heading>{heading}</Heading> : heading}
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
