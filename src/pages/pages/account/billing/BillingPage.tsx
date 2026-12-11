import { formatDate, formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import MoreIcon from "@/assets/more.svg?react";
import PdfIcon from "@/assets/pdf.svg?react";
import { Avatar } from "@/component/Avatar";
import { invoices } from "@/mock-data/invoices";
import VisaIcon from "@/assets/visa.svg?react";
import "./BillingPage.css";

const teammates = [
  "Alice Turner",
  "Max Novak",
  "Demi Wilkinson",
  "Phoenix Baker",
  "Candice Wu",
  "Olivia Rhye",
];

function downloadReceipts(rows: typeof invoices) {
  const content = [
    "Invoice,Date,Amount,Plan,Users",
    ...rows.map(({ name, date, amount, users }) =>
      [name, '"' + date + '"', amount.toFixed(2), "Basic plan", users].join(
        ",",
      ),
    ),
  ].join("\n");
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/csv;charset=utf-8" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download =
    rows.length === 1
      ? "receipt-" + rows[0].id + ".csv"
      : "billing-history.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function BillingPage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="page-stack billing-page">
      <header className="billing-heading">
        <h2 className="billing-title">{t("plansAndBilling")}</h2>
        <p className="page-caption">{t("manageYourPlanAndBillingDetails")}</p>
      </header>
      <div className="billing-cards">
        <section className="page-panel billing-plan">
          <div className="page-heading-row">
            <div>
              <h3 className="billing-title">{t("basicPlan")}</h3>
              <p className="page-caption">
                {t("ourMostPopularPlanForSmallTeams")}
              </p>
            </div>
            <span className="billing-price">
              <strong>
                {formatMoney(20, locale, "USD", { minimumFractionDigits: 0 })}
              </strong>{" "}
              {t("perMonth")}
            </span>
          </div>
          <div className="billing-avatars">
            {teammates.map((name) => (
              <Avatar key={name} name={name} />
            ))}
          </div>
          <div className="page-actions">
            <Link className="billing-upgrade" to="/pricing">
              {t("upgradePlan")}
              <ChevronDown size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="page-panel billing-payment-card">
          <div>
            <h3 className="billing-title">{t("paymentMethod")}</h3>
            <p className="page-caption">{t("changeHowYouPayForYourPlan")}</p>
          </div>
          <div className="billing-payment">
            <VisaIcon />
            <div className="billing-payment-details">
              <strong>{t("visaEndingIn6789")}</strong>
              <small>{t("expiry012023")}</small>
            </div>
            <Link className="page-button" to="/billing/invoices/demo">
              {t("edit")}
            </Link>
          </div>
        </section>
      </div>

      {/* Bảng lịch sử hóa đơn và tải biên nhận mẫu. */}
      <section className="page-panel billing-history">
        <div className="page-heading-row billing-history-heading">
          <div>
            <h2 className="billing-title">{t("billingHistory")}</h2>
            <p className="page-caption">
              {t("downloadYourPreviousPlanReceiptsAndUsage")}
            </p>
          </div>
          <button
            type="button"
            className="page-button"
            onClick={() =>
              downloadReceipts(
                selected.length
                  ? invoices.filter(({ id }) => selected.includes(id))
                  : invoices,
              )
            }
          >
            {selected.length ? t("downloadSelected") : t("downloadAll")}
          </button>
        </div>
        <div className="page-table-wrap">
          <table className="page-table">
            <thead>
              <tr>
                <th scope="col">{t("billing")}</th>
                <th scope="col">
                  <span className="sr-only">{t("paymentStatus")}</span>
                </th>
                <th scope="col">{t("billingDate")}</th>
                <th scope="col">{t("amount")}</th>
                <th scope="col">{t("plan")}</th>
                <th scope="col">{t("users")}</th>
                <th scope="col">
                  <span className="sr-only">{t("actions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>
                    <div className="billing-invoice">
                      <input
                        type="checkbox"
                        aria-label={t("selection", { name: invoice.name })}
                        checked={selected.includes(invoice.id)}
                        onChange={(event) =>
                          setSelected(
                            event.target.checked
                              ? [...selected, invoice.id]
                              : selected.filter((id) => id !== invoice.id),
                          )
                        }
                      />
                      <PdfIcon aria-hidden="true" />
                      <Link to={"/billing/invoices/" + invoice.id}>
                        {invoice.name}
                      </Link>
                    </div>
                  </td>
                  <td>{t("paid")}</td>
                  <td>{formatDate(invoice.date, locale)}</td>
                  <td>{formatMoney(invoice.amount, locale)}</td>
                  <td>{t("basicPlan")}</td>
                  <td>
                    {invoice.users.toLocaleString(locale)} {t("users")}
                  </td>
                  <td>
                    <div className="billing-row-actions">
                      <button
                        type="button"
                        className="page-button"
                        data-variant="dark"
                        onClick={() => downloadReceipts([invoice])}
                      >
                        {t("downloadAll")}
                      </button>
                      <details className="billing-row-menu">
                        <summary
                          aria-label={t("moreActions", { name: invoice.name })}
                        >
                          <MoreIcon aria-hidden="true" />
                        </summary>
                        <Link to={"/billing/invoices/" + invoice.id}>
                          {t("viewInvoice")}
                        </Link>
                      </details>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
