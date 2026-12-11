import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function SocialStep() {
  const { t } = useTranslation("commerce");
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>{t("social")}</h2>
      <div className="page-fields">
        <Field
          label={t("facebookAccount")}
          error={translateError(t, errors.facebook?.message)}
        >
          <input placeholder="@warner" {...register("facebook")} />
        </Field>
        <Field
          label={t("instagramAccount")}
          error={translateError(t, errors.instagram?.message)}
        >
          <input placeholder="@warner" {...register("instagram")} />
        </Field>
        <Field
          label={t("linkedinAccount")}
          error={translateError(t, errors.linkedin?.message)}
        >
          <input placeholder="@warner" {...register("linkedin")} />
        </Field>
        <Field
          label={t("dribbleAccount")}
          error={translateError(t, errors.dribble?.message)}
        >
          <input placeholder="@warner" {...register("dribble")} />
        </Field>
        <Field
          label={t("behanceAccount")}
          error={translateError(t, errors.behance?.message)}
        >
          <input placeholder="@warner" {...register("behance")} />
        </Field>
        <Field
          label={t("ui8Account")}
          error={translateError(t, errors.ui8?.message)}
        >
          <input placeholder="@warner" {...register("ui8")} />
        </Field>
      </div>
    </>
  );
}
