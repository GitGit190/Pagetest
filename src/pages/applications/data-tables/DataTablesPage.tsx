import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { DataTable } from "@/component/DataTable";
import { Avatar } from "@/component/Avatar";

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

const rows = employees.map(
  ([name, position, age, office, salary, startDate], index) => ({
    name,
    position,
    age,
    office,
    salary,
    startDate,
    avatar: `${import.meta.env.BASE_URL}product-avatars/${index + 1}.png`,
  }),
);

export default function DataTablesPage() {
  const { t } = useTranslation("applications");
  const locale = useLocale();
  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  // Bảng nhân sự của Application/Data tables.

  return (
    <div className="page-stack">
      <DataTable
        title={t("dataTables")}
        rows={rows}
        rowId={(row) => row.name}
        columns={[
          {
            label: t("name"),
            value: (row) => row.name,
            render: (row) => (
              <span className="employee-name">
                <Avatar name={row.name} image={row.avatar} />
                {row.name}
              </span>
            ),
          },
          { label: t("position"), value: (row) => t("job." + row.position) },
          { label: t("age"), value: (row) => row.age },
          { label: t("office"), value: (row) => row.office },
          {
            label: t("salary"),
            value: (row) => row.salary,
            render: (row) => currency.format(row.salary),
          },
          {
            label: t("startDate"),
            value: (row) => row.startDate,
            render: (row) => dateFormat.format(new Date(row.startDate)),
          },
        ]}
      />
    </div>
  );
}
