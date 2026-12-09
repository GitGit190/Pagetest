import { FormSelect } from "@/component/Select";
import { useFormContext } from "react-hook-form";
import { Field } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function PricingStep() {
  const {
    control,
    register,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>Pricing</h2>
      <div className="page-fields">
        <Field label="Price" error={errors.price?.message}>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="$100"
            {...register("price", { valueAsNumber: true })}
          />
        </Field>
        <Field label="Currency" error={errors.currency?.message}>
          <FormSelect
            control={control}
            name="currency"
            options={["USD", "EUR", "VND"]}
          />
        </Field>
        <Field label="SKU" error={errors.sku?.message}>
          <input placeholder="829672639" {...register("sku")} />
        </Field>
        <Field label="Tags" error={errors.tags?.message}>
          <input
            placeholder="In stock"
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
