import { Camera, Star } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import CrateIcon from "../../../../assets/crate.svg?react";
import HelpIcon from "../../../../assets/help.svg?react";
import { StepIndicator } from "../../../../component/StepIndicator";
import { demoOrder, money, orderDate, orders } from "../../../../mock-data/commerce";
import "./OrderDetailPage.css";

const milestones = [
  "Order received",
  "Order generate",
  "Order transmitted",
  "Order delivered",
];
const ratings = [1, 2, 3, 4, 5];
const formatPrice = (amount: number) =>
  money.format(amount).replace(/\.00$/, "");

export default function OrderDetailPage() {
  const { orderId } = useParams();
  const order =
    orderId === "demo" ? demoOrder : orders.find(({ id }) => id === orderId);

  return order ? (
    <OrderDetails key={order.id} order={order} />
  ) : (
    <div className="page-stack">
      <section className="page-panel">
        <p>Order not found.</p>
        <Link to="/commerce/orders" className="page-button">
          Back to orders
        </Link>
      </section>
    </div>
  );
}

function OrderDetails({ order }: { order: (typeof orders)[number] }) {
  const [rating, setRating] = useState(4);
  const [submitted, setSubmitted] = useState(false);
  const tax = 20;
  const delivery = 10;
  const total = order.price + tax + delivery;
  const delivered = order.status === "Delivered";
  const active = delivered ? 3 : order.status === "Paid" ? 1 : 0;
  const date = orderDate
    .format(new Date(order.date))
    .replace(/ ([0-9]{4})$/, ", $1");

  return (
    <div className="page-stack order-detail">
      <StepIndicator labels={milestones} active={active} connected />
      <section className="page-panel order-panel">
        <header className="page-heading-row">
          <div>
            <h2 className="order-section-title">Order details</h2>
            <dl className="order-meta">
              <div>
                <dt>Order no:</dt>
                <dd>
                  {order.id === "demo" ? "EL-5414587" : "#" + order.number}
                </dd>
              </div>
              <div>
                <dt>From:</dt>
                <dd>
                  <time dateTime={order.date}>{date}</time>
                </dd>
              </div>
              <div>
                <dt>Code:</dt>
                <dd>{order.sku}</dd>
              </div>
            </dl>
          </div>
          <button
            type="button"
            className="page-button order-invoice"
            onClick={() => window.print()}
          >
            Invoice
          </button>
        </header>
        <div className="order-columns">
          <section>
            <h3 className="order-section-title">Product detail</h3>
            <div className="surface-card order-box order-product">
              <span className="order-product-icon" aria-hidden="true">
                {order.id === "demo" ? <Camera size={27} /> : <CrateIcon />}
              </span>
              <div>
                <h4>{order.product}</h4>
                <p>{formatPrice(order.price)}</p>
                {delivered && (
                  <p className="order-note">Order was delivered 2 days ago</p>
                )}
                <p>{order.status}</p>
              </div>
              <HelpIcon className="order-help" aria-hidden="true" />
            </div>
          </section>
          <section>
            <h4>Billing Information</h4>
            <div className="surface-card order-box">
              <h4>{order.customer}</h4>
              <dl className="order-box-details">
                {order.id === "demo" && (
                  <div>
                    <dt>Company Name :</dt>
                    <dd>Viking Burrito</dd>
                  </div>
                )}
                <div>
                  <dt>Email Address :</dt>
                  <dd>{order.email}</dd>
                </div>
                {order.id === "demo" && (
                  <div>
                    <dt>VAT number :</dt>
                    <dd>FRB1235476</dd>
                  </div>
                )}
              </dl>
              <HelpIcon className="order-help" aria-hidden="true" />
            </div>
          </section>
          <section>
            <h3 className="order-section-title">Payment detail</h3>
            <div className="surface-card order-box order-payment">
              <h4>Master Card</h4>
              <p>Master 1234 **** 58745</p>
              <p className="order-note">Expire 12/23</p>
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
            <h4>Order Summary</h4>
            <div className="surface-card order-box order-summary">
              <dl className="order-box-details">
                <div>
                  <dt>Product Price :</dt>
                  <dd>{formatPrice(order.price)}</dd>
                </div>
                <div>
                  <dt>Delivery :</dt>
                  <dd>{formatPrice(delivery)}</dd>
                </div>
                <div>
                  <dt>Taxes :</dt>
                  <dd>{formatPrice(tax)}</dd>
                </div>
                <div className="order-total">
                  <dt>Total :</dt>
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
                    <legend>
                      Do you like the product? Leave us a review here
                    </legend>
                    <div className="order-stars">
                      {ratings.map((value) => (
                        <label key={value} data-filled={value <= rating}>
                          <input
                            className="sr-only"
                            aria-label={
                              value + (value === 1 ? " star" : " stars")
                            }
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
                  <button type="submit">Submit</button>
                  {submitted && <p role="status">Review submitted.</p>}
                </form>
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
