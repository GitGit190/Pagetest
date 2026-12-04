import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { UploadField } from "../../../../component/PageForm";
import {
  ProductFields,
  productSections,
} from "../../../../component/ProductFields";
import { StepIndicator } from "../../../../component/StepIndicator";
import { addProduct } from "../../../../store";
import {
  emptyProduct,
  productSchema,
  type ProductValues,
} from "../../../../type/product";
import "./AddProductPage.css";

const steps = ["info", "media", "inventory", "pricing"] as const;
const labels = ["Product Info", "Media", "Inventory", "Pricing"];
const base = "/commerce/products/new/";
const listPath = "/commerce/products";

export default function AddProductPage() {
  const { step } = useParams();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const form = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { ...emptyProduct, price: undefined },
  });
  const thumbnail = form.watch("thumbnail");
  const current = steps.find((item) => item === step);

  if (!current)
    return (
      <Navigate
        replace
        to={base + (step === "social" ? "inventory" : "info")}
      />
    );
  const index = steps.indexOf(current);

  function selectImage(file: File) {
    if (
      !["image/jpeg", "image/png"].includes(file.type) ||
      file.size > 1024 * 1024
    ) {
      form.setError("thumbnail", {
        message: "Choose a JPG or PNG image up to 1 MB.",
      });
      return;
    }

    const reader = new FileReader();
    setUploading(true);
    reader.onload = () => {
      form.clearErrors("thumbnail");
      form.setValue("thumbnail", String(reader.result), { shouldDirty: true });
      setUploading(false);
    };
    reader.onerror = () => {
      form.setError("thumbnail", { message: "Could not open the image." });
      setUploading(false);
    };
    reader.readAsDataURL(file);
  }

  async function next(section: (typeof steps)[number]) {
    if (uploading || form.formState.isSubmitting) return;
    if (section !== "pricing") {
      if (await form.trigger(productSections[section], { shouldFocus: true })) {
        navigate(base + steps[index + 1]);
      }
      return;
    }

    await form.handleSubmit(
      (values) => {
        form.clearErrors("root");
        try {
          addProduct(values);
          navigate(listPath);
        } catch {
          form.setError("root", {
            message: "Could not save the product. Please try again.",
          });
        }
      },
      (errors) => {
        const invalid = steps.find((item) =>
          productSections[item].some((name) => errors[name]),
        );
        if (invalid) navigate(base + invalid);
      },
    )();
  }

  return (
    <div className="page-stack add-product-shell">
      <StepIndicator labels={labels} active={index} connected />
      <form
        className="page-panel page-form add-product-card"
        data-step={current}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void next(current);
        }}
      >
        <ProductFields section={current} form={form} />
        {current === "media" && (
          <div className="add-product-upload">
            <UploadField
              title="Product image"
              accept="image/jpeg,image/png"
              onSelect={(file) => {
                if (!uploading) selectImage(file);
              }}
              dashPattern="5 5"
              hint="JPG or PNG, up to 1 MB"
              prompt={
                <>
                  Drop your image here or{" "}
                  <span className="text-brand">Browse</span>
                </>
              }
            />
            {thumbnail &&
              productSchema.shape.thumbnail.safeParse(thumbnail).success && (
                <img src={thumbnail} alt="Product preview" />
              )}
          </div>
        )}
        {form.formState.errors.root?.message && (
          <p role="alert">{form.formState.errors.root.message}</p>
        )}
        <div className="page-actions">
          <Link
            className="page-button"
            data-variant="outline"
            to={index ? base + steps[index - 1] : listPath}
          >
            {index ? "Back" : "Cancel"}
          </Link>
          <button
            type="submit"
            className="page-button"
            disabled={uploading || form.formState.isSubmitting}
          >
            {current === "pricing" ? "Create product" : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
}
