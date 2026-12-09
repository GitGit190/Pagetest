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
  { label: "Users", value: "35k", tone: "purple", icon: UserIcon },
  { label: "Clicks", value: "1m", tone: "green", icon: ClickIcon },
  { label: "Sales", value: "345$", tone: "red", icon: SaleIcon },
  { label: "Items", value: "68", tone: "blue", icon: CrateIcon },
];

const earnings = [
  {
    kind: "Illustration",
    tone: "purple",
    description: "Bento 3D Kit illustration pack",
  },
  {
    kind: "Coded Template",
    tone: "green",
    description: "Bento 3D Kit coded template",
  },
  {
    kind: "Illustration",
    tone: "red",
    description: "Bento 3D Kit illustration collection",
  },
];

export function DashboardPage() {
  const payoutDialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="dashboard-grid">
      <div className="dashboard-column">
        {/* Card người dùng hoạt động và bộ chỉ số Dashboard. */}
        <section className="surface-card dashboard-activity-card">
          <h2 className="section-heading">Active users right now</h2>
          <div className="dashboard-activity">
            <div className="dashboard-activity-summary">
              <strong className="dashboard-user-total">300</strong>
              <span className="dashboard-page-views">
                <PageIcon aria-hidden="true" /> Page views per minute
              </span>
              <div className="dashboard-sparkline">
                <EChart label="Page-view trend" options={activitySparkline} />
              </div>
              <p>Upgrade your payout method in setting</p>
            </div>
            <div className="dashboard-activity-chart">
              <EChart label="Active users by minute" options={activeUsers} />
            </div>
          </div>

          <div className="dashboard-metrics">
            {metrics.map(({ label, value, tone, icon: Icon }) => (
              <div key={label} className="dashboard-metric" data-tone={tone}>
                <span className="dashboard-metric-label">
                  <span className="dashboard-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {label}
                </span>
                <strong>{value}</strong>
                <span className="dashboard-metric-bar" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>

        {/* Biểu đồ Sales by Age. */}
        <section className="surface-card dashboard-sales-card">
          <header className="dashboard-sales-header">
            <h2 className="section-heading">Sales by Age</h2>
            <span className="dashboard-legend">Sales</span>
          </header>
          <div>
            <EChart label="Sales by age" options={salesByAge} />
          </div>
        </section>
      </div>

      <div className="dashboard-column">
        {/* Card thu nhập, danh sách item và biểu đồ impression. */}
        <section className="surface-card dashboard-payout">
          <h2 className="section-heading">Your earning this month</h2>
          <strong>735.2$</strong>
          <p>Update your payout method in Setting</p>
          <button
            type="button"
            onClick={() => payoutDialog.current?.showModal()}
          >
            Withdraw All Earnings
          </button>
          <dialog
            ref={payoutDialog}
            className="dashboard-dialog"
            aria-labelledby="payout-title"
          >
            <h2 id="payout-title" className="section-heading">
              Withdraw All Earnings
            </h2>
            <p>
              Available earnings: $735.20. A payout method is required to
              continue.
            </p>
            <form method="dialog">
              <button autoFocus>Close</button>
            </form>
          </dialog>
        </section>

        <section className="surface-card dashboard-items">
          <h2 className="section-heading">Earnings by item</h2>
          {earnings.map(({ kind, tone, description }) => (
            <details
              className="dashboard-item"
              key={description}
              data-tone={tone}
            >
              <summary>
                <span className="dashboard-icon">
                  <CrateIcon aria-hidden="true" />
                </span>
                <span className="dashboard-item-text">
                  <strong>Bento 3D Kit</strong>
                  <span>{kind}</span>
                </span>
                <RightIcon className="dashboard-item-arrow" width={17} height={17} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </section>

        <section className="surface-card dashboard-impressions">
          <h2 className="section-heading">Impression</h2>
          <div>
            <EChart label="Impressions by weekday" options={impressions} />
          </div>
        </section>
      </div>
    </div>
  );
}
