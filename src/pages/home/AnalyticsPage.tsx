import { formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Select } from "@/component/Select";
import FlagGermany from "flag-icons/flags/4x3/de.svg?react";
import FlagSpain from "flag-icons/flags/4x3/es.svg?react";
import FlagPakistan from "flag-icons/flags/4x3/pk.svg?react";
import FlagUnitedStates from "flag-icons/flags/4x3/us.svg?react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import DesktopIcon from "@/assets/desktop.svg?react";
import LaptopIcon from "@/assets/laptop.svg?react";
import PhoneIcon from "@/assets/phone.svg?react";
import TabletIcon from "@/assets/tablet.svg?react";
import { EChart } from "@/component/EChart";
import { watchlistOptions, type WatchlistPeriod } from "./analytics.charts";
import { salesOptions, type SalesPeriod } from "@/mock-data/sales-funnel-chart";
import "./AnalyticsPage.css";

const metrics = [
  {
    title: "copy.availableToWithdraw",
    value: 1567.99,
    change: 0.1,
    tone: "purple",
  },
  {
    title: "copy.todayRevenueTitle",
    value: 2868.99,
    change: 0.03,
    tone: "red",
  },
  {
    title: "copy.todaySessionsTitle",
    value: 156000,
    change: 0.032,
    tone: "green",
  },
  {
    title: "copy.subscribers",
    value: 3422,
    change: 0.083,
    tone: "purple",
  },
];

const devices = [
  { label: "copy.mobile", value: 0.9642000000000001, icon: PhoneIcon },
  { label: "copy.desktop", value: 0.0276, icon: LaptopIcon },
  { label: "copy.tablet", value: 0.008199999999999999, icon: TabletIcon },
  { label: "copy.tv", value: 0.12300000000000001, icon: DesktopIcon },
];

const countries = [
  { label: "copy.pakistan", value: 0.54, flag: FlagPakistan },
  { label: "copy.germany", value: 0.32, flag: FlagGermany },
  { label: "copy.unitedStateTitle", value: 0.27, flag: FlagUnitedStates },
  { label: "copy.spain", value: 0.25, flag: FlagSpain },
];

const watchlistPeriods: WatchlistPeriod[] = ["Day", "Week", "Month"];

export function AnalyticsPage() {
  const { t } = useTranslation("dashboard");
  const locale = useLocale();
  const compact = new Intl.NumberFormat(locale, { notation: "compact" });
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 2,
  });
  const [salesPeriod, setSalesPeriod] = useState<SalesPeriod>("This Month");
  const [watchlistPeriod, setWatchlistPeriod] =
    useState<WatchlistPeriod>("Day");

  return (
    <div className="analytics-grid">
      {/* Bốn chỉ số tổng quan của Analytics. */}
      <section
        className="surface-card analytics-metrics"
        aria-label={t("keyMetrics")}
      >
        {metrics.map(({ title, value, change, tone }, index) => (
          <div className="analytics-metric" key={t(title)}>
            <h2>{t(title)}</h2>
            <span className="analytics-change" data-tone={tone}>
              {tone === "red" ? (
                <ChevronDown size={12} aria-hidden="true" />
              ) : (
                <ChevronUp size={12} aria-hidden="true" />
              )}
              {percent.format(change)}
            </span>
            <strong>
              {index < 2
                ? formatMoney(value, locale)
                : index === 2
                  ? compact.format(value)
                  : value.toLocaleString(locale)}
            </strong>
            <p>
              {
                [
                  new Intl.DateTimeFormat(locale, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    timeZone: "UTC",
                  }).format(Date.UTC(2022, 6, 20)),
                  t("orders", { count: 143 }),
                  t("visitorCount", { count: compact.format(32000) }),
                  t("averageOrder", { amount: formatMoney(32.48, locale) }),
                ][index]
              }
            </p>
          </div>
        ))}
      </section>

      {/* Biểu đồ Sales Funnel và bộ lọc tháng. */}
      <section className="surface-card analytics-chart-card">
        <header className="analytics-card-heading">
          <h2 className="section-heading">{t("salesFunnel")}</h2>
          <div className="analytics-select">
            <Select
              aria-label={t("salesPeriod")}
              value={salesPeriod}
              onValueChange={(value) =>
                setSalesPeriod(
                  value === "Last Month" ? "Last Month" : "This Month",
                )
              }
              options={[
                { value: "This Month", label: t("option.thisMonth") },
                { value: "Last Month", label: t("option.lastMonth") },
              ]}
            />
          </div>
        </header>
        <EChart
          label={
            t("salesFunnel") +
            " — " +
            t(
              salesPeriod === "This Month"
                ? "option.thisMonth"
                : "option.lastMonth",
            )
          }
          options={salesOptions(salesPeriod)}
        />
      </section>

      {/* Danh sách tỷ lệ theo thiết bị. */}
      <section className="surface-card analytics-list-card overflow-hidden">
        <h2 className="section-heading">{t("deviceCategory")}</h2>
        <dl>
          {devices.map(({ label, value, icon: Icon }) => (
            <div key={t(label)}>
              <dt>
                <span className="analytics-device-icon">
                  <Icon aria-hidden="true" />
                </span>
                {t(label)}
              </dt>
              <dd>{percent.format(value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Biểu đồ Watchlists và bộ chọn ngày, tuần, tháng. */}
      <section className="surface-card analytics-chart-card analytics-watchlists">
        <header className="analytics-card-heading">
          <h2 className="section-heading">{t("watchlists")}</h2>
          <div
            className="analytics-periods"
            role="group"
            aria-label={t("watchlistsPeriod")}
          >
            {watchlistPeriods.map((period) => (
              <button
                key={t("period." + period)}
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
          label={t("watchlists") + " — " + t("period." + watchlistPeriod)}
          options={watchlistOptions(watchlistPeriod)}
        />
      </section>

      {/* Thẻ Top Countries. */}
      <section className="surface-card analytics-list-card analytics-countries">
        <h2 className="section-heading">{t("topCountries")}</h2>
        <dl>
          {countries.map(({ label, value, flag: Flag }) => (
            <div key={t(label)}>
              <dt>
                <span className="analytics-flag" aria-hidden="true">
                  <Flag />
                </span>
                {t(label)}
              </dt>
              <dd>{percent.format(value)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
