import { Check } from "lucide-react";
import { useState } from "react";
import "./PricingPage.css";

const plans = [
  {
    name: "Free/Personal",
    note: "For a Lifetime",
    action: "Current Plan",
    features: [
      "Unlimited Projects",
      "Share with 5 team members",
      "Sync across devices",
      "API Access",
      "Complete Documentation",
      "Integration help",
    ],
  },
  {
    name: "$89/Professional",
    note: "/year",
    action: "Try for free",
    features: [
      "Everything in free plan",
      "Unlimited projects",
      "Share with 5 team members",
      "30 day version history",
      "Complete Documentation",
      "Integration help",
    ],
  },
  {
    name: "Custom/Enterprise",
    note: "Reach out for a quote",
    action: "Contact Us",
    features: [
      "Everything in Team plan",
      "Advanced security",
      "Custom contract",
      "User provisioning (SCIM)",
      "Complete Documentation",
      "SAML SSO",
    ],
  },
];

export default function PricingPage() {
  const [selected, setSelected] = useState("");

  return (
    <div className="page-stack pricing-page">
      <header>
        <h2>Pricing</h2>
        <p className="page-caption">
          Simple Pricing. No Hidden Fees. Advance Features for your business.
        </p>
      </header>
      {/* So sánh ba gói Personal, Professional và Enterprise. */}
      <div className="pricing-plans">
        {plans.map(({ name, note, action, features }, index) => (
          <article className="page-panel pricing-plan" key={name}>
            <header>
              <h3>{name}</h3>
              <p className="page-caption">{note}</p>
            </header>
            <button
              type="button"
              className="page-button"
              data-variant={index === 0 ? "outline" : undefined}
              disabled={index === 0}
              onClick={() => setSelected(name)}
            >
              {action}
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
                    <span>{feature}</span>
                  </li>
                );
              })}
            </ul>
            {selected === name && (
              <p className="page-feedback" role="status">
                {index === 1
                  ? "Professional trial selected in this demo."
                  : "Enterprise inquiry selected in this demo."}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
