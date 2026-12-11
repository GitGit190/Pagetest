import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import UserIcon from "@/assets/user.svg?react";
import { useFormContext } from "react-hook-form";
import type { WizardValues } from "./wizardForm";

const choices = [
  "Design",
  "Develop",
  "Code",
  "Design",
  "Develop",
  "Code",
  "Design",
  "Develop",
  "Code",
];

export function AccountStep() {
  const { t } = useTranslation("applications");
  const {
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>{t("whatAreYouDoingCheckboxes")}</h2>
        <p>{t("giveUsMoreDetailAboutYouWhat")}</p>
      </header>
      <fieldset className="wizard-choices">
        <legend className="sr-only">{t("interests")}</legend>
        {choices.map((choice, index) => (
          <label className="wizard-choice" key={index}>
            <input
              className="sr-only"
              type="checkbox"
              value={choice + "-" + index}
              {...register("interests")}
            />
            <span>
              <UserIcon aria-hidden="true" />
            </span>
            {t("interest." + choice)}
            <small className="sr-only">
              {t("interestOption", { count: index + 1 })}
            </small>
          </label>
        ))}
      </fieldset>
      {errors.interests && (
        <p role="alert">{translateError(t, errors.interests.message)}</p>
      )}
    </>
  );
}
