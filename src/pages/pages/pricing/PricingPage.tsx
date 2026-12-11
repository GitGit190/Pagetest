import { formatMoney } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { useState } from "react";
import "./PricingPage.css";

const plans = [
  {
    name: "copy.freePersonal",
    note: "copy.forALifetimeTitle",
    action: "copy.currentPlanTitle",
    features: [
      "copy.unlimitedProjectsTitle",
      "copy.shareWith5TeamMembers",
      "copy.syncAcrossDevices",
      "copy.apiAccessTitle",
      "copy.completeDocumentationTitle",
      "copy.integrationHelp",
    ],
  },
  {
    name: "professionalPrice",
    price: 89,
    note: "copy.year",
    action: "copy.tryForFree",
    features: [
      "copy.everythingInFreePlan",
      "copy.unlimitedProjects",
      "copy.shareWith5TeamMembers",
      "copy.30DayVersionHistory",
      "copy.completeDocumentationTitle",
      "copy.integrationHelp",
    ],
  },
  {
    name: "copy.customEnterprise",
    note: "copy.reachOutForAQuote",
    action: "copy.contactUsTitle",
    features: [
      "copy.everythingInTeamPlanTitle",
      "copy.advancedSecurity",
      "copy.customContract",
      "copy.userProvisioningScim",
      "copy.completeDocumentationTitle",
      "copy.samlSsoTitle",
    ],
  },
];

export default function PricingPage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const [selected, setSelected] = useState("");

  return (
    <div className="page-stack pricing-page">
      <header>
        <h2>{t("pricing")}</h2>
        <p className="page-caption">
          {t("simplePricingNoHiddenFeesAdvanceFeatures")}
        </p>
      </header>
      {/* So sánh ba gói Personal, Professional và Enterprise. */}
      <div className="pricing-plans">
        {plans.map(({ name, note, action, features, price }, index) => (
          <article className="page-panel pricing-plan" key={name}>
            <header>
              <h3>
                {price === undefined
                  ? t(name)
                  : t(name, {
                      price: formatMoney(price, locale, "USD", {
                        minimumFractionDigits: 0,
                      }),
                    })}
              </h3>
              <p className="page-caption">{t(note)}</p>
            </header>
            <button
              type="button"
              className="page-button"
              data-variant={index === 0 ? "outline" : undefined}
              disabled={index === 0}
              onClick={() => setSelected(name)}
            >
              {t(action)}
            </button>
            <ul>
              {features.map((feature, item) => {
                const isAvailable = item % 2 === 1;
                return (
                  <li key={feature}>
                    <span
                      className="pricing-feature-icon"
                      data-included={isAvailable}
                      aria-hidden="true"
                    >
                      {isAvailable && <Check size={12} />}
                    </span>
                    <span>{t(feature)}</span>
                  </li>
                );
              })}
            </ul>
            {selected === name && (
              <p className="page-feedback" role="status">
                {index === 1
                  ? t("professionalTrialSelectedInThisDemo")
                  : t("enterpriseInquirySelectedInThisDemo")}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
