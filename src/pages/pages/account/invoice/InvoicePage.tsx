import { useLocale } from "@/i18n/useLocale";
import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const { invoiceId } = useParams();
  const { user } = useUser();
  const fullName = user ? `${user.firstName} ${user.lastName}` : "";
  const [receipt, setReceipt] = useState<string>();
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
  const formattedAmount = amount.toLocaleString(locale, {
    style: "currency",
    currency: "USD",
  });

  if (!invoice)
    return (
      <div className="page-stack">
        <h2 className="section-heading">{t("invoiceNotFound")}</h2>
        <Link to="/billing">{t("backToBilling")}</Link>
      </div>
    );

  return (
    <div className="page-stack invoice-page">
      <h2>{t("paymentDetails")}</h2>
      <div className="invoice-wrapper">
        <details className="invoice-panel">
          <summary>
            {t("contact")} <ChevronDown size={22} aria-hidden="true" />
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
            {t("payment")} <ChevronDown size={22} aria-hidden="true" />
          </summary>
          <form
            className="page-form invoice-content h-[715px]"
            noValidate
            onSubmit={handleSubmit((values) =>
              setReceipt(values.paymentMethod),
            )}
          >
            <h3>{t("paymentMethod")}</h3>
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
                  aria-label={t("newCard")}
                  type="radio"
                  value="New card"
                  {...register("paymentMethod")}
                />
                <PlusIcon aria-hidden="true" />
                <span>{t("newCard")}</span>
              </label>
            </div>
            <div className="invoice-half">
              <Field
                label={t("cardHolderName")}
                error={translateError(t, errors.name?.message)}
              >
                <input
                  placeholder="John Walden"
                  {...register("name", {
                    required: "validation.enterTheCardholderName",
                  })}
                />
              </Field>
            </div>
            <div className="invoice-half">
              <Field label={t("billingAddress")}>
                <FormSelect
                  control={control}
                  name="country"
                  options={(user?.address.country &&
                  !countries.includes(user.address.country)
                    ? [user.address.country, ...countries]
                    : countries
                  ).map((value) => ({
                    value,
                    label: t("country." + value, { defaultValue: value }),
                  }))}
                />
              </Field>
            </div>
            <div className="page-fields">
              <Field
                label={t("zipCode")}
                error={translateError(t, errors.zip?.message)}
              >
                <input
                  placeholder="6789123"
                  {...register("zip", { required: "validation.enterAZipCode" })}
                />
              </Field>
              <Field label={t("city")}>
                <input {...register("city")} />
              </Field>
            </div>
            <label className="invoice-address">
              <input type="checkbox" {...register("invoiceAddress")} />{" "}
              {t("invoiceAddress")}
            </label>
            <button className="page-button" type="submit">
              {t("pay")} {formattedAmount}
            </button>
            {receipt && (
              <p className="page-feedback" role="status">
                {t("demoPayment", {
                  method: receipt === "New card" ? t("newCard") : receipt,
                })}
              </p>
            )}
          </form>
        </details>
      </div>
    </div>
  );
}
