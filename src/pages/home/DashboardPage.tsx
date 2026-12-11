import { formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import ClickIcon from "@/assets/click.svg?react";
import CrateIcon from "@/assets/crate.svg?react";
import SaleIcon from "@/assets/sale.svg?react";
import UserIcon from "@/assets/user.svg?react";
import PageIcon from "@/assets/pages.svg?react";
import RightIcon from "@/assets/right.svg?react";
import { EChart } from "@/component/EChart";
import {
  activeUsers,
  activitySparkline,
  impressions,
} from "./dashboard.charts";
import { salesByAge } from "@/mock-data/sales-by-age-chart";
import "./DashboardPage.css";

const metrics = [
  { label: "copy.users", value: 35000, tone: "purple", icon: UserIcon },
  { label: "copy.clicks", value: 1000000, tone: "green", icon: ClickIcon },
  { label: "copy.sales", value: 345, tone: "red", icon: SaleIcon },
  { label: "copy.items", value: 68, tone: "blue", icon: CrateIcon },
];

const earnings = [
  {
    kind: "copy.illustration",
    tone: "purple",
    description: "copy.bento3dKitIllustrationPackTitle",
  },
  {
    kind: "copy.codedTemplateTitle",
    tone: "green",
    description: "copy.bento3dKitCodedTemplateTitle",
  },
  {
    kind: "copy.illustration",
    tone: "red",
    description: "copy.bento3dKitIllustrationCollectionTitle",
  },
];

export function DashboardPage() {
  const { t } = useTranslation("dashboard");
  const locale = useLocale();
  const compact = new Intl.NumberFormat(locale, { notation: "compact" });
  const earningsAmount = formatMoney(735.2, locale);
  const payoutDialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-column">
        {/* Card người dùng hoạt động và bộ chỉ số Dashboard. */}
        <section className="surface-card dashboard-activity-card">
          <h2 className="section-heading">{t("activeUsersRightNow")}</h2>
          <div className="dashboard-activity">
            <div className="dashboard-activity-summary">
              <strong className="dashboard-user-total">
                {compact.format(300)}
              </strong>
              <span className="dashboard-page-views">
                <PageIcon aria-hidden="true" /> {t("pageViewsPerMinute")}
              </span>
              <div className="dashboard-sparkline">
                <EChart
                  label={t("pageViewTrend")}
                  options={activitySparkline}
                />
              </div>
              <p>{t("upgradeYourPayoutMethodInSetting")}</p>
            </div>
            <div className="dashboard-activity-chart">
              <EChart label={t("activeUsersByMinute")} options={activeUsers} />
            </div>
          </div>

          <div className="dashboard-metrics">
            {metrics.map(({ label, value, tone, icon: Icon }) => (
              <div key={t(label)} className="dashboard-metric" data-tone={tone}>
                <span className="dashboard-metric-label">
                  <span className="dashboard-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {t(label)}
                </span>
                <strong>
                  {label === "copy.sales"
                    ? formatMoney(value, locale, "USD", {
                        minimumFractionDigits: 0,
                      })
                    : compact.format(value)}
                </strong>
                <span className="dashboard-metric-bar" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>

        {/* Biểu đồ Sales by Age. */}
        <section className="surface-card dashboard-sales-card">
          <header className="dashboard-sales-header">
            <h2 className="section-heading">{t("salesByAge")}</h2>
            <span className="dashboard-legend">{t("sales")}</span>
          </header>
          <div>
            <EChart label={t("salesByAgeChart")} options={salesByAge} />
          </div>
        </section>
      </div>

      <div className="dashboard-column">
        {/* Card thu nhập, danh sách item và biểu đồ impression. */}
        <section className="surface-card dashboard-payout">
          <h2 className="section-heading">{t("yourEarningThisMonth")}</h2>
          <strong>{earningsAmount}</strong>
          <p>{t("updateYourPayoutMethodInSetting")}</p>
          <button
            type="button"
            onClick={() => payoutDialog.current?.showModal()}
          >
            {t("withdrawAllEarnings")}
          </button>
          <dialog
            ref={payoutDialog}
            className="dashboard-dialog"
            aria-labelledby="payout-title"
          >
            <h2 id="payout-title" className="section-heading">
              {t("withdrawAllEarnings")}
            </h2>
            <p>{t("payoutNote", { amount: earningsAmount })}</p>
            <form method="dialog">
              <button autoFocus>{t("close")}</button>
            </form>
          </dialog>
        </section>

        <section className="surface-card dashboard-items">
          <h2 className="section-heading">{t("earningsByItem")}</h2>
          {earnings.map(({ kind, tone, description }) => (
            <details
              className="dashboard-item"
              key={t(description)}
              data-tone={tone}
            >
              <summary>
                <span className="dashboard-icon">
                  <CrateIcon aria-hidden="true" />
                </span>
                <span className="dashboard-item-text">
                  <strong>Bento 3D Kit</strong>
                  <span>{t(kind)}</span>
                </span>
                <RightIcon
                  className="dashboard-item-arrow"
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </summary>
              <p>{t(description)}</p>
            </details>
          ))}
        </section>

        <section className="surface-card dashboard-impressions">
          <h2 className="section-heading">{t("impression")}</h2>
          <div>
            <EChart label={t("impressionsByWeekday")} options={impressions} />
          </div>
        </section>
      </div>
    </div>
  );
}
