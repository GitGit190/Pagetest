import { formatDate, formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Camera, Star } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import CrateIcon from "@/assets/crate.svg?react";
import HelpIcon from "@/assets/help.svg?react";
import { StepIndicator } from "@/component/StepIndicator";
import { demoOrder, orders } from "@/mock-data/commerce";
import "./OrderDetailPage.css";

const milestones = [
  "orderReceived",
  "orderGenerate",
  "orderTransmitted",
  "orderDelivered",
];
const ratings = [1, 2, 3, 4, 5];

export default function OrderDetailPage() {
  const { t } = useTranslation("commerce");
  const { orderId } = useParams();
  const order =
    orderId === "demo" ? demoOrder : orders.find(({ id }) => id === orderId);

  return order ? (
    <OrderDetails key={order.id} order={order} />
  ) : (
    <div className="page-stack">
      <section className="page-panel">
        <p>{t("orderNotFound")}</p>
        <Link to="/commerce/orders" className="page-button">
          {t("backToOrders")}
        </Link>
      </section>
    </div>
  );
}

function OrderDetails({ order }: { order: (typeof orders)[number] }) {
  const { t } = useTranslation("commerce");
  const [rating, setRating] = useState(4);
  const [submitted, setSubmitted] = useState(false);
  const tax = 20;
  const delivery = 10;
  const total = order.price + tax + delivery;
  const delivered = order.status === "Delivered";
  const active = delivered ? 3 : order.status === "Paid" ? 1 : 0;
  const locale = useLocale();
  const date = formatDate(order.date, locale);
  const formatPrice = (amount: number) =>
    formatMoney(amount, locale, "USD", { minimumFractionDigits: 0 });

  return (
    <div className="page-stack order-detail">
      <StepIndicator
        labels={milestones.map((key) => t(key))}
        active={active}
        connected
      />
      <section className="page-panel order-panel">
        <header className="page-heading-row">
          <div>
            <h2 className="order-section-title">{t("orderDetails")}</h2>
            <dl className="order-meta">
              <div>
                <dt>{t("orderNo")}</dt>
                <dd>
                  {order.id === "demo" ? "EL-5414587" : "#" + order.number}
                </dd>
              </div>
              <div>
                <dt>{t("from")}</dt>
                <dd>
                  <time dateTime={order.date}>{date}</time>
                </dd>
              </div>
              <div>
                <dt>{t("code")}</dt>
                <dd>{order.sku}</dd>
              </div>
            </dl>
          </div>
          <button
            type="button"
            className="page-button order-invoice"
            onClick={() => window.print()}
          >
            {t("invoice")}
          </button>
        </header>
        <div className="order-columns">
          <section>
            <h3 className="order-section-title">{t("productDetail")}</h3>
            <div className="surface-card order-box order-product">
              <span className="order-product-icon" aria-hidden="true">
                {order.id === "demo" ? <Camera size={27} /> : <CrateIcon />}
              </span>
              <div>
                <h4>{order.product}</h4>
                <p>{formatPrice(order.price)}</p>
                {delivered && (
                  <p className="order-note">{t("orderWasDelivered2DaysAgo")}</p>
                )}
                <p>{t("status." + order.status)}</p>
              </div>
              <HelpIcon className="order-help" aria-hidden="true" />
            </div>
          </section>
          <section>
            <h4>{t("billingInformation")}</h4>
            <div className="surface-card order-box">
              <h4>{order.customer}</h4>
              <dl className="order-box-details">
                {order.id === "demo" && (
                  <div>
                    <dt>{t("companyName")}</dt>
                    <dd>Viking Burrito</dd>
                  </div>
                )}
                <div>
                  <dt>{t("emailAddress")}</dt>
                  <dd>{order.email}</dd>
                </div>
                {order.id === "demo" && (
                  <div>
                    <dt>{t("vatNumber")}</dt>
                    <dd>FRB1235476</dd>
                  </div>
                )}
              </dl>
              <HelpIcon className="order-help" aria-hidden="true" />
            </div>
          </section>
          <section>
            <h3 className="order-section-title">{t("paymentDetail")}</h3>
            <div className="surface-card order-box order-payment">
              <h4>{t("masterCard")}</h4>
              <p>Master 1234 **** 58745</p>
              <p className="order-note">{t("expire1223")}</p>
              <div className="layout-row justify-between">
                <span>
                  {order.id === "demo" ? "Aiden Max" : order.customer}
                </span>
                <span className="order-card-brand" aria-hidden="true" />
              </div>
              <HelpIcon className="order-help" aria-hidden="true" />
            </div>
          </section>
          <section>
            <h4>{t("orderSummary")}</h4>
            <div className="surface-card order-box order-summary">
              <dl className="order-box-details">
                <div>
                  <dt>{t("productPrice")}</dt>
                  <dd>{formatPrice(order.price)}</dd>
                </div>
                <div>
                  <dt>{t("delivery")}</dt>
                  <dd>{formatPrice(delivery)}</dd>
                </div>
                <div>
                  <dt>{t("taxes")}</dt>
                  <dd>{formatPrice(tax)}</dd>
                </div>
                <div className="order-total">
                  <dt>{t("total")}</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              {delivered && (
                <form
                  className="order-review"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <fieldset>
                    <legend>{t("doYouLikeTheProductLeaveUs")}</legend>
                    <div className="order-stars">
                      {ratings.map((value) => (
                        <label key={value} data-filled={value <= rating}>
                          <input
                            className="sr-only"
                            aria-label={t("reviewStars", { count: value })}
                            name="order-rating"
                            type="radio"
                            value={value}
                            checked={value === rating}
                            onChange={() => {
                              setRating(value);
                              setSubmitted(false);
                            }}
                          />
                          <Star size={22} aria-hidden="true" />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <button type="submit">{t("submit")}</button>
                  {submitted && <p role="status">{t("reviewSubmitted")}</p>}
                </form>
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
