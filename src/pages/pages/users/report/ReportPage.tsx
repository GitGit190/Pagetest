import { formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Select } from "@/component/Select";
import { useSearchParams } from "react-router-dom";
import { PageChart } from "@/component/PageChart";
import {
  loanIncomeOptions,
  paymentsOptions,
  sales,
  salesClosedOptions,
} from "./report.charts";
import "./ReportPage.css";

const metrics: [number, string][] = [
  [8098.32, "copy.payment"],
  [901256.01, "copy.loanIncome"],
  [987256.98, "copy.grossAmount"],
  [564164.57, "copy.jobsCreate"],
];
const periods = [
  ["Last month", "copy.month"],
  ["Last quarter", "copy.quarter"],
] as const;
type PeriodFilter = "period" | "paymentsPeriod";

export default function ReportPage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const [params, setParams] = useSearchParams();

  const getPeriod = (filter: PeriodFilter) =>
    params.get(filter) === periods[1][0] ? periods[1][0] : periods[0][0];
  const factor = getPeriod("period") === periods[0][0] ? 1 : 1.4;
  const paymentsFactor =
    getPeriod("paymentsPeriod") === periods[0][0] ? 1 : 1.4;

  function renderPeriodSelect(filter: PeriodFilter, label: string) {
    return (
      <div className="report-period">
        <Select
          aria-label={t(label)}
          value={getPeriod(filter)}
          onValueChange={(value) => {
            setParams((previous) => {
              const next = new URLSearchParams(previous);
              next.set(filter, value);
              return next;
            });
          }}
          options={periods.map(([value, label]) => ({
            value,
            label: t(label),
          }))}
        />
      </div>
    );
  }

  return (
    <div className="page-stack">
      {/* Chỉ số thanh toán và thu nhập. */}
      <section
        className="page-panel report-metrics"
        aria-label={t("reportTotals")}
      >
        {metrics.map(([amount, label]) => (
          <div key={label}>
            <h1>{formatMoney(amount, locale)}</h1>
            <p>{t(label)}</p>
          </div>
        ))}
      </section>

      <PageChart
        title=""
        chartLabel={t("caseClosed")}
        size="expanded"
        options={salesClosedOptions(
          sales.map((value) => Math.round(value * factor)),
        )}
        controls={
          <div className="report-chart-heading">
            <div>
              <p>{t("statistics")}</p>
              <h3>{t("caseClosed")}</h3>
            </div>
            {renderPeriodSelect("period", "reportPeriod")}
          </div>
        }
      />

      <div className="report-breakdown">
        <PageChart
          title=""
          chartLabel={t("payments")}
          options={paymentsOptions(paymentsFactor)}
          controls={
            <div className="report-chart-heading">
              <div>
                <p>{t("payments")}</p>
                <h3>{formatMoney(7124.8, locale)}</h3>
              </div>
              {renderPeriodSelect("paymentsPeriod", "paymentsPeriod")}
            </div>
          }
        />
        <PageChart
          title=""
          chartLabel={t("loanIncome")}
          options={loanIncomeOptions(factor)}
          controls={
            <div className="report-chart-heading">
              <div>
                <p>{t("loanIncome")}</p>
                <h3>{formatMoney(860472.29, locale)}</h3>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
