import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { WizardValues } from "./wizardForm";

export function AboutStep({
  photo,
  onPhotoChange,
}: {
  photo: string;
  onPhotoChange: (file: File) => void;
}) {
  const { t } = useTranslation("applications");
  const {
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();
  return (
    <>
      <header>
        <h2>{t("letsStartWithTheBasicInformation")}</h2>
        <p>{t("letUsKnowYourNameAndEmail")}</p>
      </header>
      <div className="wizard-photo">
        <label>
          <img
            src={photo || import.meta.env.BASE_URL + "product-avatars/10.png"}
            alt=""
          />
          <span>
            <Pencil aria-hidden="true" size={14} />
          </span>
          <input
            className="sr-only"
            aria-label={t("changeProfilePhoto")}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              if (file?.type.startsWith("image/")) onPhotoChange(file);
            }}
          />
        </label>
        <div>
          <strong>{t("profilePhoto")}</strong>
          <p>{t("thisWillBeDisplayedOnYourProfile")}</p>
        </div>
      </div>
      <div className="page-fields">
        <Field
          label={t("firstName")}
          error={translateError(t, errors.firstName?.message)}
        >
          <input
            placeholder="Kame"
            autoComplete="given-name"
            {...register("firstName")}
          />
        </Field>
        <Field
          label={t("lastName")}
          error={translateError(t, errors.lastName?.message)}
        >
          <input
            placeholder="Williamson"
            autoComplete="family-name"
            {...register("lastName")}
          />
        </Field>
        <Field
          label={t("emailAddress")}
          error={translateError(t, errors.email?.message)}
        >
          <input
            type="email"
            placeholder="kamewilliamson@gmail.com"
            autoComplete="email"
            {...register("email")}
          />
        </Field>
        <Field label={t("dateOfBirth")}>
          <input type="date" autoComplete="bday" {...register("birthday")} />
        </Field>
        <Field label={t("city")}>
          <input placeholder="Berlin, Germany" {...register("profileCity")} />
        </Field>
        <Field
          label={t("postalCode")}
          error={translateError(t, errors.postalCode?.message)}
        >
          <input
            placeholder="87532"
            autoComplete="postal-code"
            {...register("postalCode")}
          />
        </Field>
      </div>
    </>
  );
}
