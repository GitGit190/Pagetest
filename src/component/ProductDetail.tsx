import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { formatProductPrice } from "../mock-data/commerce";
import type { Product } from "../type/product";
import "./ProductDetail.css";

export function ProductDetail({
  product,
  onClose,
  children,
}: {
  product: Product;
  onClose: () => void;
  children?: ReactNode;
}) {
  const { t } = useTranslation("commerce");
  const locale = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const image = product.thumbnail || product.images?.[0];

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="product-detail-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <section className="page-panel product-detail-card">
        <header className="page-heading-row">
          <h2 id={titleId}>{product.title}</h2>
          <form method="dialog">
            <button className="page-button" data-variant="outline" autoFocus>
              {t("close")}
            </button>
          </form>
        </header>
        <div
          className="product-detail-content"
          data-with-image={Boolean(image)}
        >
          {image && <img src={image} alt={product.title} />}
          <div className="product-detail-info">
            {product.description && <p>{product.description}</p>}
            <dl className="product-detail-fields">
              <div>
                <dt>{t("price")}</dt>
                <dd>{formatProductPrice(product, locale)}</dd>
              </div>
              <div>
                <dt>{t("category")}</dt>
                <dd>
                  {t("option." + product.category, {
                    defaultValue: product.category,
                  })}
                </dd>
              </div>
              <div>
                <dt>{t("sku")}</dt>
                <dd>{product.sku}</dd>
              </div>
              <div>
                <dt>{t("quantity")}</dt>
                <dd>{new Intl.NumberFormat(locale).format(product.stock)}</dd>
              </div>
              <div>
                <dt>{t("status")}</dt>
                <dd>{t("status." + product.availabilityStatus)}</dd>
              </div>
              {product.brand && (
                <div>
                  <dt>{t("brand")}</dt>
                  <dd>{product.brand}</dd>
                </div>
              )}
              {product.rating !== undefined && (
                <div>
                  <dt>{t("rating")}</dt>
                  <dd>
                    {new Intl.NumberFormat(locale).format(product.rating)} / 5
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
        {children && <footer className="page-actions">{children}</footer>}
      </section>
    </dialog>
  );
}
