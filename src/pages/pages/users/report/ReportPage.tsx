import { ChevronDown } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { PageChart } from "../../../../component/PageChart";
import {
  loanIncomeOptions,
  paymentsOptions,
  sales,
  salesClosedOptions,
} from "./report.charts";
import "./ReportPage.css";

const metrics = [
  ["$8,098.32", "Payment"],
  ["$901,256.01", "Loan income"],
  ["$987,256.98", "Gross amount"],
  ["$564,164.57", "Jobs create"],
];
const periods = [
  ["Last month", "Month"],
  ["Last quarter", "Quarter"],
] as const;
type PeriodFilter = "period" | "paymentsPeriod";

export default function ReportPage() {
  const [params, setParams] = useSearchParams();

  const getPeriod = (filter: PeriodFilter) =>
    params.get(filter) === periods[1][0] ? periods[1][0] : periods[0][0];
  const factor = getPeriod("period") === periods[0][0] ? 1 : 1.4;
  const paymentsFactor = getPeriod("paymentsPeriod") === periods[0][0] ? 1 : 1.4;

  function renderPeriodSelect(filter: PeriodFilter, label: string) {
    return (
      <div className="report-period">
        <select
          aria-label={label}
          value={getPeriod(filter)}
          onChange={(event) => {
            const value = event.target.value;
            setParams((previous) => {
              const next = new URLSearchParams(previous);
              next.set(filter, value);
              return next;
            });
          }}
        >
          {periods.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" size={16} />
      </div>
    );
  }

  return (
    <div className="page-stack">
      {/* Chỉ số thanh toán và thu nhập. */}
      <section className="page-panel report-metrics" aria-label="Report totals">
        {metrics.map(([amount, label]) => (
          <div key={label}>
            <h1>{amount}</h1>
            <p>{label}</p>
          </div>
        ))}
      </section>

      <PageChart
        title=""
        chartLabel="Case closed"
        size="expanded"
        options={salesClosedOptions(sales.map((value) => Math.round(value * factor)))}
        controls={
          <div className="report-chart-heading">
            <div>
              <p>Statistics</p>
              <h3>Case closed</h3>
            </div>
            {renderPeriodSelect("period", "Report period")}
          </div>
        }
      />

      <div className="report-breakdown">
        <PageChart
          title=""
          chartLabel="Payments"
          options={paymentsOptions(paymentsFactor)}
          controls={
            <div className="report-chart-heading">
              <div>
                <p>Payments</p>
                <h3>$7,124.80</h3>
              </div>
              {renderPeriodSelect("paymentsPeriod", "Payments period")}
            </div>
          }
        />
        <PageChart
          title=""
          chartLabel="Loan income"
          options={loanIncomeOptions(factor)}
          controls={
            <div className="report-chart-heading">
              <div>
                <p>Loan income</p>
                <h3>$860,472.29</h3>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
