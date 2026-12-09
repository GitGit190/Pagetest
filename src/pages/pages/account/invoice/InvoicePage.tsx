import { FormSelect } from "@/component/Select";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import PaypalIcon from "@/assets/paypal.svg?react";
import PlusIcon from "@/assets/plus-filled.svg?react";
import VisaIcon from "@/assets/visa.svg?react";
import { Field } from "@/component/PageForm";
import { useUser } from "@/context/UserContext";
import { invoices } from "@/mock-data/invoices";
import "./InvoicePage.css";

type Payment = {
  name: string;
  country: string;
  zip: string;
  city: string;
  invoiceAddress: boolean;
  paymentMethod: string;
};
const defaults: Payment = {
  name: "",
  country: "Germany",
  zip: "",
  city: "Berlin",
  invoiceAddress: true,
  paymentMethod: "Visa",
};
const countries = ["Germany", "United States", "Vietnam"];

export default function InvoicePage() {
  const { invoiceId } = useParams();
  const { user } = useUser();
  const fullName = user ? `${user.firstName} ${user.lastName}` : "";
  const [receipt, setReceipt] = useState("");
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Payment>({
    defaultValues: user
      ? {
          ...defaults,
          name: fullName,
          country: user.address.country,
          city: user.address.city,
          zip: user.address.postalCode,
        }
      : defaults,
  });

  const invoice = invoices.find(({ id }) => id === invoiceId);
  const amount = invoice?.id === "demo" ? 67 : (invoice?.amount ?? 0);
  const formattedAmount = amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  if (!invoice)
    return (
      <div className="page-stack">
        <h2 className="section-heading">Invoice not found</h2>
        <Link to="/billing">Back to billing</Link>
      </div>
    );

  return (
    <div className="page-stack invoice-page">
      <h2>Payment Details</h2>
      <div className="invoice-wrapper">
        <details className="invoice-panel">
          <summary>
            Contact <ChevronDown size={22} aria-hidden="true" />
          </summary>
          <div className="invoice-content">
            <strong>{fullName || "Arda Cruz"}</strong>
            <p className="page-caption">
              {user?.email ?? "billing@example.com"}
            </p>
          </div>
        </details>

        {/* Accordion thông tin thanh toán và hóa đơn. */}
        <details className="invoice-panel" open>
          <summary>
            Payment <ChevronDown size={22} aria-hidden="true" />
          </summary>
          <form
            className="page-form invoice-content h-[715px]"
            noValidate
            onSubmit={handleSubmit((values) =>
              setReceipt(
                "Demo payment confirmed via " + values.paymentMethod + ".",
              ),
            )}
          >
            <h3>Payment method</h3>
            <div className="invoice-methods">
              <label className="invoice-method">
                <input
                  className="sr-only"
                  aria-label="Visa"
                  type="radio"
                  value="Visa"
                  {...register("paymentMethod")}
                />
                <span className="invoice-method-check" aria-hidden="true">
                  <Check size={17} strokeWidth={3} />
                </span>
                <span className="invoice-method-text">
                  347809
                  <small>Visa</small>
                </span>
                <VisaIcon className="invoice-method-logo" aria-hidden="true" />
              </label>
              <label className="invoice-method">
                <input
                  className="sr-only"
                  aria-label="PayPal"
                  type="radio"
                  value="PayPal"
                  {...register("paymentMethod")}
                />
                <span className="invoice-method-check" aria-hidden="true">
                  <Check size={17} strokeWidth={3} />
                </span>
                <span className="invoice-method-text">
                  347809
                  <small>PayPal</small>
                </span>
                <PaypalIcon
                  className="invoice-method-logo"
                  aria-hidden="true"
                />
              </label>
              <label className="invoice-method invoice-method-add">
                <input
                  className="sr-only"
                  aria-label="New card"
                  type="radio"
                  value="New card"
                  {...register("paymentMethod")}
                />
                <PlusIcon aria-hidden="true" />
                <span>New card</span>
              </label>
            </div>
            <div className="invoice-half">
              <Field label="Card holder name" error={errors.name?.message}>
                <input
                  placeholder="John Walden"
                  {...register("name", {
                    required: "Enter the cardholder name.",
                  })}
                />
              </Field>
            </div>
            <div className="invoice-half">
              <Field label="Billing address">
                <FormSelect
                  control={control}
                  name="country"
                  options={
                    user?.address.country &&
                    !countries.includes(user.address.country)
                      ? [user.address.country, ...countries]
                      : countries
                  }
                />
              </Field>
            </div>
            <div className="page-fields">
              <Field label="Zip code" error={errors.zip?.message}>
                <input
                  placeholder="6789123"
                  {...register("zip", { required: "Enter a zip code." })}
                />
              </Field>
              <Field label="City">
                <input {...register("city")} />
              </Field>
            </div>
            <label className="invoice-address">
              <input type="checkbox" {...register("invoiceAddress")} /> Invoice
              Address
            </label>
            <button className="page-button" type="submit">
              Pay {formattedAmount}
            </button>
            {receipt && (
              <p className="page-feedback" role="status">
                {receipt}
              </p>
            )}
          </form>
        </details>
      </div>
    </div>
  );
}
