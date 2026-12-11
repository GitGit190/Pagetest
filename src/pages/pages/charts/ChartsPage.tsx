import { formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Select } from "@/component/Select";
import { useState } from "react";
import HelpIcon from "@/assets/help.svg?react";
import { PageChart } from "@/component/PageChart";
import type { SalesPeriod } from "@/mock-data/sales-funnel-chart";
import { barChart, gradientChart, lineChart, pieChart } from "./charts.options";
import "./ChartsPage.css";

export default function ChartsPage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const [period, setPeriod] = useState<SalesPeriod>("This Month");

  return (
    <div className="page-stack charts-page">
      <header>
        <h2>{t("charts")}</h2>
        <p className="page-caption">{t("chartsOnThisPageUseEcharts")}</p>
      </header>

      {/* Bốn mẫu biểu đồ trong frame Charts. */}
      <div className="charts-grid">
        <PageChart
          title={t("lineChart")}
          size="tall"
          options={lineChart}
          controls={<span className="charts-legend">{t("sales")}</span>}
        />
        <PageChart
          title={t("pieChart")}
          size="tall"
          options={pieChart}
          controls={<HelpIcon className="charts-pie-help" aria-hidden="true" />}
        />
        <PageChart
          title=""
          chartLabel="Bar Chart"
          size="tall"
          options={barChart}
          controls={
            <div className="charts-bar-heading">
              <p>{t("barChart")}</p>
              <h3>{formatMoney(860472.29, locale)}</h3>
            </div>
          }
        />
        <PageChart
          title={t("lineChartGradient")}
          size="tall"
          options={gradientChart(period)}
          controls={
            <div className="charts-period">
              <Select
                aria-label={t("gradientChartPeriod")}
                value={period}
                onValueChange={(value) => setPeriod(value as SalesPeriod)}
                options={[
                  { value: "This Month", label: t("option.thisMonth") },
                  { value: "Last Month", label: t("option.lastMonth") },
                ]}
              />
            </div>
          }
        />
      </div>
    </div>
  );
}
