import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { FormSelect } from "@/component/Select";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function PricingStep() {
  const { t } = useTranslation("commerce");
  const {
    control,
    register,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>{t("pricing")}</h2>
      <div className="page-fields">
        <Field
          label={t("price")}
          error={translateError(t, errors.price?.message)}
        >
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="$100"
            {...register("price", { valueAsNumber: true })}
          />
        </Field>
        <Field
          label={t("currency")}
          error={translateError(t, errors.currency?.message)}
        >
          <FormSelect
            control={control}
            name="currency"
            options={["USD", "EUR", "VND"]}
          />
        </Field>
        <Field label={t("sku")} error={translateError(t, errors.sku?.message)}>
          <input placeholder="829672639" {...register("sku")} />
        </Field>
        <Field
          label={t("tags")}
          error={translateError(t, errors.tags?.message)}
        >
          <input
            placeholder={t("inStock")}
            defaultValue={getValues("tags")?.join(", ")}
            onChange={(event) =>
              setValue(
                "tags",
                event.target.value
                  .split(",")
                  .map((tag) => tag.trim())
                  .filter(Boolean),
                { shouldDirty: true, shouldValidate: true },
              )
            }
          />
        </Field>
      </div>
    </>
  );
}
