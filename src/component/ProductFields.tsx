import type { FieldPath, UseFormReturn } from "react-hook-form";
import { productSchema, type ProductValues } from "../type/product";
import { Field } from "./PageForm";
import "./ProductFields.css";

export const productSections = {
  info: ["title", "category", "description"],
  media: ["thumbnail"],
  inventory: ["sku", "stock", "availabilityStatus"],
  pricing: ["price"],
} satisfies Record<string, FieldPath<ProductValues>[]>;

type ProductSection = keyof typeof productSections;
type ProductField = (typeof productSections)[ProductSection][number];

const labels: Record<ProductField, string> = {
  title: "Product name",
  category: "Category",
  description: "Description",
  thumbnail: "Image URL",
  sku: "SKU",
  stock: "Quantity",
  availabilityStatus: "Status",
  price: "Price (USD)",
};

const titles: Record<ProductSection, string> = {
  info: "Product Information",
  media: "Media",
  inventory: "Inventory",
  pricing: "Pricing",
};

export function ProductFields({
  section,
  form,
}: {
  section: ProductSection;
  form: UseFormReturn<ProductValues>;
}) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <>
      <h2 className="product-form-title">{titles[section]}</h2>
      <div className="page-fields product-form-fields">
        {productSections[section].map((name) => {
          const numeric = name === "price" || name === "stock";
          return (
            <Field
              key={name}
              label={labels[name]}
              error={errors[name]?.message}
            >
              {name === "availabilityStatus" ? (
                <select {...register(name)}>
                  {productSchema.shape.availabilityStatus.options.map(
                    (status) => (
                      <option key={status}>{status}</option>
                    ),
                  )}
                </select>
              ) : name === "description" ? (
                <textarea {...register(name)} />
              ) : (
                <input
                  type={numeric ? "number" : "text"}
                  min={numeric ? 0 : undefined}
                  step={
                    name === "price" ? "0.01" : name === "stock" ? 1 : undefined
                  }
                  {...register(name, { valueAsNumber: numeric })}
                />
              )}
            </Field>
          );
        })}
      </div>
    </>
  );
}
