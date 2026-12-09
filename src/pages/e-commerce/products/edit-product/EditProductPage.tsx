import { FormSelect } from "@/component/Select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Field } from "@/component/PageForm";
import { saveProduct, useAppSelector } from "@/store";
import {
  productSchema,
  type Product,
  type ProductValues,
} from "@/type/product";
import "./EditProductPage.css";

function EditProductForm({
  product,
  listPath,
}: {
  product: Product;
  listPath: string;
}) {
  const navigate = useNavigate();
  const form = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      ...product,
      availabilityStatus:
        productSchema.shape.availabilityStatus.safeParse(
          product.availabilityStatus,
        ).data ?? (product.stock > 0 ? "In Stock" : "Out of Stock"),
    },
  });
  const { isDirty, isSubmitting, errors } = form.formState;
  const { control, register } = form;

  function save(values: ProductValues) {
    form.clearErrors("root");
    try {
      saveProduct({ ...product, ...values });
      navigate(listPath);
    } catch {
      form.setError("root", {
        message: "Could not save the product. Please try again.",
      });
    }
  }

  return (
    <form
      className="page-panel page-form edit-product-form"
      noValidate
      onSubmit={form.handleSubmit(save)}
    >
      <section className="page-panel page-form edit-product-section">
        <h2>Product Information</h2>
        <div className="page-fields">
          <Field label="Name" error={errors.title?.message}>
            <input {...register("title")} />
          </Field>
          <Field label="Category" error={errors.category?.message}>
            <input {...register("category")} />
          </Field>
          <Field label="Description" error={errors.description?.message}>
            <textarea {...register("description")} />
          </Field>
        </div>
      </section>
      <section className="page-panel page-form edit-product-section">
        <h2>Media</h2>
        <div className="page-fields">
          <Field label="Image URL" error={errors.thumbnail?.message}>
            <input {...register("thumbnail")} />
          </Field>
        </div>
      </section>
      <section className="page-panel page-form edit-product-section">
        <h2>Inventory</h2>
        <div className="page-fields">
          <Field label="SKU" error={errors.sku?.message}>
            <input {...register("sku")} />
          </Field>
          <Field label="Quantity" error={errors.stock?.message}>
            <input
              type="number"
              min="0"
              step="1"
              {...register("stock", { valueAsNumber: true })}
            />
          </Field>
          <Field label="Status" error={errors.availabilityStatus?.message}>
            <FormSelect
              control={control}
              name="availabilityStatus"
              options={productSchema.shape.availabilityStatus.options}
            />
          </Field>
        </div>
      </section>
      <section className="page-panel page-form edit-product-section">
        <h2>Pricing</h2>
        <div className="page-fields">
          <Field label="Price" error={errors.price?.message}>
            <input
              type="number"
              min="0"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
            />
          </Field>
        </div>
      </section>
      {errors.root?.message && <p role="alert">{errors.root.message}</p>}
      <div className="page-actions edit-product-actions">
        <Link to={listPath} className="page-button" data-variant="outline">
          Back to products
        </Link>
        <button
          type="submit"
          className="page-button"
          disabled={!isDirty || isSubmitting}
        >
          Save changes
        </button>
      </div>
    </form>
  );
}

function ProductEditor({ id, listPath }: { id: number; listPath: string }) {
  const product = useAppSelector((state) =>
    state.products.find((item) => item.id === id),
  );
  if (product) return <EditProductForm product={product} listPath={listPath} />;

  return (
    <section className="page-panel page-form">
      <p role="status">Product not found.</p>
      <div className="page-actions">
        <Link to={listPath} className="page-button" data-variant="outline">
          Back to products
        </Link>
      </div>
    </section>
  );
}

export default function EditProductPage() {
  const { productId } = useParams();
  const { state } = useLocation();
  const id = Number(productId);
  const listPath =
    "/commerce/products" + (state?.listSearch ? `?${state.listSearch}` : "");

  return (
    <div className="page-stack">
      <ProductEditor key={id} id={id} listPath={listPath} />
    </div>
  );
}
