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
  actions?: ReactNode;
};

const pageSizes = [10, 20, 50];

// Bảng có tìm kiếm, sắp xếp và phân trang cho dữ liệu mẫu.
export function DataTable<Row>({
  title,
  rows,
  columns,
  rowId,
  actions,
}: TableProps<Row>) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(pageSizes[0]);
  const [sort, setSort] = useState<{ index: number; descending: boolean }>();

  const term = query.trim().toLowerCase();
  const filtered = rows.filter((row) =>
    columns.some((column) =>
      String(column.value(row)).toLowerCase().includes(term),
    ),
  );

  if (sort) {
    const column = columns[sort.index];
    filtered.sort((a, b) => {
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

  const lastPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const current = Math.min(page, lastPage);
  const visible = filtered.slice(current * pageSize, (current + 1) * pageSize);

  return (
    <section className="page-panel data-table-panel">
      <header className="page-heading-row">
        <h2 className="section-heading">{title}</h2>
        {actions}
      </header>
      <div className="page-heading-row">
        <input
          className="page-input data-table-search"
          aria-label={"Search " + title}
          type="search"
          placeholder="Search..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
        />
        <label className="data-table-controls">
          Rows per page
          <select
            className="page-input"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(0);
            }}
          >
            {pageSizes.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="page-table-wrap">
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
                <td colSpan={columns.length}>No results found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <footer className="page-heading-row">
        <p aria-live="polite">
          {filtered.length ? current * pageSize + 1 : 0}–
          {Math.min((current + 1) * pageSize, filtered.length)} of{" "}
          {filtered.length}
        </p>
        <div className="page-actions">
          <button
            type="button"
            className="page-button"
            data-variant="outline"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="page-button"
            data-variant="outline"
            disabled={current === lastPage}
            onClick={() => setPage(current + 1)}
          >
            Next
          </button>
        </div>
      </footer>
    </section>
  );
}
