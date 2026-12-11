import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { FormSelect } from "@/component/Select";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

const sizes = ["Small", "Medium", "Large", "XL"];
const categories = ["Clothing", "Electronics", "Furniture", "Shoes"];

export function ProductInfoStep({
  existingSize,
  existingCategory,
}: { existingSize?: string; existingCategory?: string } = {}) {
  const { t } = useTranslation("commerce");
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>{t("productInformation")}</h2>
      <div className="page-fields">
        <Field
          label={t("name")}
          error={translateError(t, errors.title?.message)}
        >
          <input placeholder="Off -White" {...register("title")} />
        </Field>
        <Field
          label={t("weight")}
          error={translateError(t, errors.weight?.message)}
        >
          <input
            type="number"
            min="0"
            step="any"
            placeholder="42"
            {...register("weight", {
              setValueAs: (value) => (value === "" ? undefined : Number(value)),
            })}
          />
        </Field>
        <Field
          label={t("sizes")}
          error={translateError(t, errors.size?.message)}
        >
          <FormSelect
            control={control}
            name="size"
            options={[
              ...new Set([...sizes, ...(existingSize ? [existingSize] : [])]),
            ].map((value) => ({
              value,
              label: t("option." + value, { defaultValue: value }),
            }))}
          />
        </Field>
        <Field
          label={t("category")}
          error={translateError(t, errors.category?.message)}
        >
          <FormSelect
            control={control}
            name="category"
            options={[
              ...new Set([
                ...categories,
                ...(existingCategory ? [existingCategory] : []),
              ]),
            ].map((value) => ({
              value,
              label: t("option." + value, { defaultValue: value }),
            }))}
          />
        </Field>
        <Field
          label={t("description")}
          error={translateError(t, errors.description?.message)}
        >
          <input
            placeholder={t("someInitialBoldText")}
            {...register("description")}
          />
        </Field>
      </div>
    </>
  );
}
