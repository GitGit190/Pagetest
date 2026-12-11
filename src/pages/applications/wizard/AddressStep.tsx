import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { FormSelect } from "@/component/Select";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { WizardValues } from "./wizardForm";

export function AddressStep() {
  const { t } = useTranslation("applications");
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>{t("areYouLivingInNiceArea")}</h2>
        <p>{t("oneThingILoveAboutTheLater")}</p>
      </header>
      <div className="page-fields">
        <Field
          label={t("streetName")}
          error={translateError(t, errors.street?.message)}
        >
          <input placeholder="Soft" {...register("street")} />
        </Field>
        <Field label={t("streetNo")}>
          <input placeholder="197" {...register("streetNumber")} />
        </Field>
        <Field
          label={t("city")}
          error={translateError(t, errors.city?.message)}
        >
          <input placeholder="Berlin" {...register("city")} />
        </Field>
        <Field label={t("country")}>
          <FormSelect
            control={control}
            name="country"
            options={[
              { value: "Germany", label: t("option.germany") },
              { value: "France", label: t("option.france") },
              { value: "United Kingdom", label: t("option.unitedKingdom") },
              { value: "United States", label: t("option.unitedStates") },
              { value: "Vietnam", label: t("option.vietnam") },
            ]}
          />
        </Field>
      </div>
    </>
  );
}
