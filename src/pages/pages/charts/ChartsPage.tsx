import { ChevronDown } from "lucide-react";
import { useState } from "react";
import HelpIcon from "../../../assets/help.svg?react";
import { PageChart } from "../../../component/PageChart";
import type { SalesPeriod } from "../../../mock-data/sales-funnel-chart";
import { barChart, gradientChart, lineChart, pieChart } from "./charts.options";
import "./ChartsPage.css";

export default function ChartsPage() {
  const [period, setPeriod] = useState<SalesPeriod>("This Month");

  return (
    <div className="page-stack charts-page">
      <header>
        <h2>Charts</h2>
        <p className="page-caption">Charts on this page use ECharts.</p>
      </header>

      {/* Bốn mẫu biểu đồ trong frame Charts. */}
      <div className="charts-grid">
        <PageChart
          title="Line Chart"
          size="tall"
          options={lineChart}
          controls={<span className="charts-legend">Sales</span>}
        />
        <PageChart
          title="Pie Chart"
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
              <p>Bar Chart</p>
              <h3>$860,472.29</h3>
            </div>
          }
        />
        <PageChart
          title="Line Chart Gradient"
          size="tall"
          options={gradientChart(period)}
          controls={
            <div className="charts-period">
              <select
                aria-label="Gradient chart period"
                value={period}
                onChange={(event) => setPeriod(event.target.value as SalesPeriod)}
              >
                <option>This Month</option>
                <option>Last Month</option>
              </select>
              <ChevronDown size={13} aria-hidden="true" />
            </div>
          }
        />
      </div>
    </div>
  );
}
