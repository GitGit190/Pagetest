import FlagGermany from "flag-icons/flags/4x3/de.svg?react";
import FlagSpain from "flag-icons/flags/4x3/es.svg?react";
import FlagPakistan from "flag-icons/flags/4x3/pk.svg?react";
import FlagUnitedStates from "flag-icons/flags/4x3/us.svg?react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import DesktopIcon from "../../assets/desktop.svg?react";
import LaptopIcon from "../../assets/laptop.svg?react";
import PhoneIcon from "../../assets/phone.svg?react";
import TabletIcon from "../../assets/tablet.svg?react";
import { EChart } from "../../component/EChart";
import { watchlistOptions, type WatchlistPeriod } from "./analytics.charts";
import {
  salesOptions,
  type SalesPeriod,
} from "../../mock-data/sales-funnel-chart";
import "./AnalyticsPage.css";

const metrics = [
  {
    title: "Available to withdraw",
    value: "$1,567.99",
    note: "Wed, Jul 20",
    change: "10.0%",
    tone: "purple",
  },
  {
    title: "Today Revenue",
    value: "$2,868.99",
    note: "143 Orders",
    change: "3.0%",
    tone: "red",
  },
  {
    title: "Today Sessions",
    value: "156k",
    note: "32k Visitors",
    change: "3.2%",
    tone: "green",
  },
  {
    title: "Subscribers",
    value: "3,422",
    note: "$32.48 Average Order",
    change: "8.3%",
    tone: "purple",
  },
];

const devices = [
  { label: "Mobile", value: "96.42%", icon: PhoneIcon },
  { label: "Desktop", value: "2.76%", icon: LaptopIcon },
  { label: "Tablet", value: "0.82%", icon: TabletIcon },
  { label: "TV", value: "12.3%", icon: DesktopIcon },
];

const countries = [
  { label: "Pakistan", value: "54%", flag: FlagPakistan },
  { label: "Germany", value: "32%", flag: FlagGermany },
  { label: "United State", value: "27%", flag: FlagUnitedStates },
  { label: "Spain", value: "25%", flag: FlagSpain },
];

const watchlistPeriods: WatchlistPeriod[] = ["Day", "Week", "Month"];

export function AnalyticsPage() {
  const [salesPeriod, setSalesPeriod] = useState<SalesPeriod>("This Month");
  const [watchlistPeriod, setWatchlistPeriod] =
    useState<WatchlistPeriod>("Day");

  return (
    <div className="analytics-grid">
      {/* Bốn chỉ số tổng quan của Analytics. */}
      <section
        className="surface-card analytics-metrics"
        aria-label="Key metrics"
      >
        {metrics.map(({ title, value, note, change, tone }) => (
          <div className="analytics-metric" key={title}>
            <h2>{title}</h2>
            <span className="analytics-change" data-tone={tone}>
              {tone === "red" ? <ChevronDown size={12} aria-hidden="true" /> : <ChevronUp size={12} aria-hidden="true" />}
                {change}
            </span>
            <strong>{value}</strong>
            <p>{note}</p>
          </div>
        ))}
      </section>

      {/* Biểu đồ Sales Funnel và bộ lọc tháng. */}
      <section className="surface-card analytics-chart-card">
        <header className="analytics-card-heading">
          <h2 className="section-heading">Sales Funnel</h2>
          <div className="analytics-select">
            <select
              aria-label="Sales period"
              value={salesPeriod}
              onChange={(event) =>
                setSalesPeriod(
                  event.target.value === "Last Month"
                    ? "Last Month"
                    : "This Month",
                )
              }
            >
              <option>This Month</option>
              <option>Last Month</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </header>
        <EChart
          label={`Sales Funnel — ${salesPeriod}`}
          options={salesOptions(salesPeriod)}
        />
      </section>

      {/* Danh sách tỷ lệ theo thiết bị. */}
      <section className="surface-card analytics-list-card overflow-hidden">
        <h2 className="section-heading">Device Category</h2>
        <dl>
          {devices.map(({ label, value, icon: Icon }) => (
            <div key={label}>
              <dt>
                <span className="analytics-device-icon">
                  <Icon aria-hidden="true" />
                </span>
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Biểu đồ Watchlists và bộ chọn ngày, tuần, tháng. */}
      <section className="surface-card analytics-chart-card analytics-watchlists">
        <header className="analytics-card-heading">
          <h2 className="section-heading">Watchlists</h2>
          <div
            className="analytics-periods"
            role="group"
            aria-label="Watchlists period"
          >
            {watchlistPeriods.map((period) => (
              <button
                key={period}
                type="button"
                aria-pressed={watchlistPeriod === period}
                onClick={() => setWatchlistPeriod(period)}
              >
                {period}
              </button>
            ))}
          </div>
        </header>
        <EChart
          label={`Watchlists — ${watchlistPeriod}`}
          options={watchlistOptions(watchlistPeriod)}
        />
      </section>

      {/* Thẻ Top Countries. */}
      <section className="surface-card analytics-list-card analytics-countries">
        <h2 className="section-heading">Top Countries</h2>
        <dl>
          {countries.map(({ label, value, flag: Flag }) => (
            <div key={label}>
              <dt>
                <span className="analytics-flag" aria-hidden="true">
                  <Flag />
                </span>
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
