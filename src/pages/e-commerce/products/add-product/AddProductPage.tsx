import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type FormEvent } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { StepIndicator } from "@/component/StepIndicator";
import { addProduct } from "@/store";
import {
  emptyProduct,
  productSchema,
  type ProductValues,
} from "@/type/product";
import { ProductInfoStep } from "./ProductInfoStep";
import { MediaStep } from "./MediaStep";
import { SocialStep } from "./SocialStep";
import { PricingStep } from "./PricingStep";
import "./AddProductPage.css";

const base = "/commerce/products/new/";
const steps = ["info", "media", "social", "pricing"];

export default function AddProductPage() {
  const { t } = useTranslation("commerce");
  const { step = "info" } = useParams();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const form = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      ...emptyProduct,
      price: undefined,
      category: "Clothing",
      size: "Large",
      currency: "USD",
    },
  });
  const index = steps.indexOf(step);
  if (index < 0)
    return (
      <Navigate
        replace
        to={base + (step === "inventory" ? "social" : "info")}
      />
    );

  async function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploading || form.formState.isSubmitting) return;
    if (
      step === "info" &&
      !(await form.trigger(["title", "weight", "category"], {
        shouldFocus: true,
      }))
    )
      return;
    if (step === "media" && form.getFieldState("thumbnail").error) return;
    if (step !== "pricing") {
      navigate(base + steps[index + 1]);
      return;
    }
    await form.handleSubmit(
      (values) => {
        try {
          addProduct(values);
          navigate("/commerce/products");
        } catch {
          form.setError("root", {
            message: "validation.couldNotSaveTheProductPleaseTry",
          });
        }
      },
      (errors) => {
        if (errors.title || errors.category || errors.weight)
          navigate(base + "info");
      },
    )();
  }

  return (
    <div className="page-stack add-product-shell">
      <StepIndicator
        labels={[
          t("copy.productInfo"),
          t("copy.media"),
          t("copy.social"),
          t("copy.pricing"),
        ]}
        active={index}
        connected
      />
      <FormProvider {...form}>
        <form
          className="page-panel page-form add-product-card"
          noValidate
          onSubmit={next}
        >
          {step === "info" && <ProductInfoStep />}
          {step === "media" && <MediaStep onUploading={setUploading} />}
          {step === "social" && <SocialStep />}
          {step === "pricing" && <PricingStep />}
          {form.formState.errors.root && (
            <p role="alert">
              {translateError(t, form.formState.errors.root.message)}
            </p>
          )}
          <div className="page-actions">
            <button
              className="page-button"
              disabled={uploading || form.formState.isSubmitting}
            >
              {t("next")}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
