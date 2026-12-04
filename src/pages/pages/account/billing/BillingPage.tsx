import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import MoreIcon from "../../../../assets/more.svg?react";
import PdfIcon from "../../../../assets/pdf.svg?react";
import { Avatar } from "../../../../component/Avatar";
import { invoices } from "../../../../mock-data/invoices";
import VisaIcon from "../../../../assets/visa.svg?react"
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
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="page-stack billing-page">
      <header className="billing-heading">
        <h2 className="billing-title">Plans and billing</h2>
        <p className="page-caption">Manage your plan and billing details</p>
      </header>
      <div className="billing-cards">
        <section className="page-panel billing-plan">
          <div className="page-heading-row">
            <div>
              <h3 className="billing-title">Basic plan</h3>
              <p className="page-caption">
                Our most popular plan for small teams.
              </p>
            </div>
            <span className="billing-price">
              <strong>$20</strong> per month
            </span>
          </div>
          <div className="billing-avatars">
            {teammates.map((name) => (
              <Avatar key={name} name={name} />
            ))}
          </div>
          <div className="page-actions">
            <Link className="billing-upgrade" to="/pricing">
              Upgrade plan
              <ChevronDown size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="page-panel billing-payment-card">
          <div>
            <h3 className="billing-title">Payment method</h3>
            <p className="page-caption">Change how you pay for your plan.</p>
          </div>
          <div className="billing-payment">
            <VisaIcon/>
            <div className="billing-payment-details">
              <strong>Visa ending in 6789</strong>
              <small>Expiry 01/2023</small>
            </div>
            <Link className="page-button" to="/billing/invoices/demo">
              Edit
            </Link>
          </div>
        </section>
      </div>

      {/* Bảng lịch sử hóa đơn và tải biên nhận mẫu. */}
      <section className="page-panel billing-history">
        <div className="page-heading-row billing-history-heading">
          <div>
            <h2 className="billing-title">Billing history</h2>
            <p className="page-caption">
              Download your previous plan receipts and usage details.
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
            {selected.length ? "Download selected" : "Download all"}
          </button>
        </div>
        <div className="page-table-wrap">
          <table className="page-table">
            <thead>
              <tr>
                <th scope="col">Billing</th>
                <th scope="col">
                  <span className="sr-only">Payment status</span>
                </th>
                <th scope="col">Billing Date</th>
                <th scope="col">Amount</th>
                <th scope="col">Plan</th>
                <th scope="col">Users</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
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
                        aria-label={"Select " + invoice.name}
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
                  <td>Paid</td>
                  <td>{invoice.date}</td>
                  <td>USD ${invoice.amount.toFixed(2)}</td>
                  <td>Basic plan</td>
                  <td>{invoice.users} Users</td>
                  <td>
                    <div className="billing-row-actions">
                      <button
                        type="button"
                        className="page-button"
                        data-variant="dark"
                        onClick={() => downloadReceipts([invoice])}
                      >
                        Download all
                      </button>
                      <details className="billing-row-menu">
                        <summary aria-label={"More actions for " + invoice.name}>
                          <MoreIcon aria-hidden="true" />
                        </summary>
                        <Link to={"/billing/invoices/" + invoice.id}>
                          View invoice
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
