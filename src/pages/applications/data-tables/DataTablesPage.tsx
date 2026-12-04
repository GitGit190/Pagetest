import { DataTable } from "../../../component/DataTable";

const employees = [
  ["Tiger Nixon", "System Architect", 61, "Tokyo", 170750, "2009-05-22"],
  ["Garrett Winters", "Accountant", 63, "San Francisco", 433060, "2011-05-22"],
  ["Ashton Cox", "Technical Author", 66, "Edinburgh", 320800, "2011-05-25"],
  [
    "Cedric Kelly",
    "Javascript Developer",
    22,
    "Edinburgh",
    433060,
    "2012-05-22",
  ],
  ["Airi Satou", "Accountant", 33, "Tokyo", 162700, "2008-11-28"],
  [
    "Brielle Williamson",
    "Integration Specialist",
    31,
    "New York",
    86000,
    "2012-12-02",
  ],
  [
    "Herrod Chandler",
    "Sales Assistant",
    45,
    "San Francisco",
    137500,
    "2009-05-30",
  ],
  [
    "Rhona Davidson",
    "Integration Specialist",
    55,
    "Tokyo",
    327900,
    "2010-10-14",
  ],
  [
    "Colleen Hurst",
    "Javascript Developer",
    39,
    "San Francisco",
    205500,
    "2009-09-15",
  ],
  ["Sonya Frost", "Software Engineer", 23, "Edinburgh", 103600, "2008-12-13"],
  ["Jena Gaines", "Office Manager", 30, "London", 90560, "2008-12-19"],
  ["Quinn Flynn", "Support Lead", 22, "Edinburgh", 342000, "2013-03-03"],
] as const;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Bảng nhân sự của Application/Data tables.
export default function DataTablesPage() {
  return (
    <div className="page-stack">
      <DataTable
        title="Data tables"
        rows={employees}
        rowId={(row) => row[0]}
        columns={[
          { label: "Name", value: (row) => row[0] },
          { label: "Position", value: (row) => row[1] },
          { label: "Age", value: (row) => row[2] },
          { label: "Office", value: (row) => row[3] },
          {
            label: "Salary",
            value: (row) => row[4],
            render: (row) => currency.format(row[4]),
          },
          { label: "Start date", value: (row) => row[5] },
        ]}
      />
    </div>
  );
}
