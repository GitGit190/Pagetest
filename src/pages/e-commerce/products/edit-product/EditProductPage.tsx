import { useTranslation } from "react-i18next";
import { FormProvider, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useAppSelector } from "@/store";
import type { Product, ProductValues } from "@/type/product";
import { PricingStep } from "../add-product/PricingStep";
import { ProductInfoStep } from "../add-product/ProductInfoStep";
import { SocialStep } from "../add-product/SocialStep";
import "./EditProductPage.css";

function EditProductForm({ product }: { product: Product }) {
  const form = useForm<ProductValues>({
    defaultValues: { ...product, availabilityStatus: undefined },
  });

  return (
    <FormProvider {...form}>
      <div className="page-panel page-form edit-product-form">
        <section className="page-panel page-form edit-product-section">
          <ProductInfoStep
            existingCategory={product.category}
            existingSize={product.size}
          />
        </section>
        <section className="page-panel page-form edit-product-section">
          <SocialStep />
        </section>
        <section className="page-panel page-form edit-product-section">
          <PricingStep />
        </section>
      </div>
    </FormProvider>
  );
}

function ProductEditor({ id }: { id: number }) {
  const { t } = useTranslation("commerce");
  const product = useAppSelector((state) =>
    state.products.find((item) => item.id === id),
  );
  if (product) return <EditProductForm product={product} />;

  return (
    <section className="page-panel page-form">
      <p role="status">{t("productNotFound")}</p>
    </section>
  );
}

export default function EditProductPage() {
  const { productId } = useParams();
  const id = Number(productId);

  return (
    <div className="page-stack">
      <ProductEditor key={id} id={id} />
    </div>
  );
}
