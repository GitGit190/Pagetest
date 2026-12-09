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
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ProductValues>();
  return (
    <>
      <h2>Product Information</h2>
      <div className="page-fields">
        <Field label="Name" error={errors.title?.message}>
          <input placeholder="Off -White" {...register("title")} />
        </Field>
        <Field label="Weight" error={errors.weight?.message}>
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
        <Field label="Sizes" error={errors.size?.message}>
          <FormSelect
            control={control}
            name="size"
            options={[
              ...new Set([...sizes, ...(existingSize ? [existingSize] : [])]),
            ]}
          />
        </Field>
        <Field label="Category" error={errors.category?.message}>
          <FormSelect
            control={control}
            name="category"
            options={[
              ...new Set([
                ...categories,
                ...(existingCategory ? [existingCategory] : []),
              ]),
            ]}
          />
        </Field>
        <Field label="Description" error={errors.description?.message}>
          <input
            placeholder="Some initial bold text"
            {...register("description")}
          />
        </Field>
      </div>
    </>
  );
}
