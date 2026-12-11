import { useTranslation } from "react-i18next";
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "./DataTable.css";

export type TableColumn<Row> = {
  label: string;
  value: (row: Row) => string | number;
  render?: (row: Row) => ReactNode;
};

type TableProps<Row> = {
  title: string;
  rows: readonly Row[];
  columns: readonly TableColumn<Row>[];
  rowId: (row: Row) => string;
};

export function DataTable<Row>({
  title,
  rows,
  columns,
  rowId,
}: TableProps<Row>) {
  const { t } = useTranslation("common");
  const [sort, setSort] = useState<{ index: number; descending: boolean }>();

  const visible = [...rows];

  if (sort) {
    const column = columns[sort.index];
    visible.sort((a, b) => {
      const left = column.value(a);
      const right = column.value(b);
      const order =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right), undefined, {
              numeric: true,
            });
      return sort.descending ? -order : order;
    });
  }

  return (
    <div className="page-panel page-table-wrap data-table-panel">
      <table className="page-table" aria-label={title}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={column.label}
                scope="col"
                aria-sort={
                  sort?.index === index
                    ? sort.descending
                      ? "descending"
                      : "ascending"
                    : undefined
                }
              >
                <button
                  className="data-table-sort"
                  type="button"
                  onClick={() =>
                    setSort({
                      index,
                      descending: sort?.index === index && !sort.descending,
                    })
                  }
                >
                  {column.label}
                  {sort?.index === index &&
                    (sort.descending ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronUp size={14} />
                    ))}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={rowId(row)}>
              {columns.map((column) => (
                <td key={column.label}>
                  {column.render ? column.render(row) : column.value(row)}
                </td>
              ))}
            </tr>
          ))}
          {visible.length === 0 && (
            <tr>
              <td colSpan={columns.length}>{t("noResultsFound")}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
