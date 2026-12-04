import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Avatar } from "../../../../component/Avatar";
import { CommerceTable } from "../../../../component/CommerceTable";
import { DeleteAlertCard } from "../../../../component/DeleteAlertCard";
import { ProductDetail } from "../../../../component/ProductDetail";
import { money } from "../../../../mock-data/commerce";
import { removeProduct, useAppSelector } from "../../../../store";
import type { Product } from "../../../../type/product";
import "./ProductListPage.css";

const pageSize = 10;
const headings = [
  "Product",
  "Category",
  "Quantity",
  "SKU",
  "Price",
  "Status",
  "Actions",
];

export default function ProductListPage() {
  const catalog = useAppSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Product | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const searchTerm = query.toLowerCase();

  function matchesSearch(product: Product) {
    return (
      !searchTerm ||
      [
        product.title,
        product.description,
        product.category,
        product.sku,
        product.brand,
        ...(product.tags ?? []),
      ].some((value) => value?.toLowerCase().includes(searchTerm))
    );
  }

  const products = catalog.filter(matchesSearch);
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const requestedPage = Number(searchParams.get("page"));
  const page = Number.isSafeInteger(requestedPage)
    ? Math.min(totalPages, Math.max(1, requestedPage))
    : 1;
  const start = (page - 1) * pageSize;
  const visible = products.slice(start, start + pageSize);

  function goToPage(nextPage: number) {
    const params = new URLSearchParams(searchParams);
    if (nextPage === 1) params.delete("page");
    else params.set("page", String(nextPage));
    setSearchParams(params);
  }

  function deleteProduct(product: Product) {
    setDeleteError("");
    try {
      removeProduct(product.id);
    } catch {
      setDeleteError(`Could not delete "${product.title}". Please try again.`);
    }
  }

  return (
    <div className="page-stack product-list">
      <div className="product-list-toolbar">
        <form
          className="product-list-search"
          role="search"
          aria-label="Product catalog"
          onSubmit={(event) => {
            event.preventDefault();
            const submitted = new FormData(event.currentTarget).get("q");
            const nextQuery =
              typeof submitted === "string" ? submitted.trim() : "";
            const params = new URLSearchParams(searchParams);
            if (nextQuery) params.set("q", nextQuery);
            else params.delete("q");
            params.delete("page");
            setSearchParams(params);
          }}
        >
          <input
            key={query}
            className="page-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <Search size={16} aria-hidden="true" />
          </button>
        </form>
        <div className="product-list-actions">
          <nav
            className="product-list-pagination"
            aria-label="Product pagination"
          >
            <button
              type="button"
              className="page-button"
              data-variant="outline"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <p aria-live="polite">
              <span aria-hidden="true">
                {products.length ? `${page} / ${totalPages}` : "0 / 0"}
              </span>
              <span className="sr-only">
                {products.length
                  ? `Page ${page} of ${totalPages}. ${products.length} products.`
                  : "No product pages"}
              </span>
            </p>
            <button
              type="button"
              className="page-button"
              data-variant="outline"
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </nav>
          <Link
            className="page-button shrink-0 whitespace-nowrap"
            to="/commerce/products/new/info"
          >
            Add product
          </Link>
        </div>
      </div>
      {deleteError && (
        <p className="page-feedback" role="alert">
          {deleteError}
        </p>
      )}
      <CommerceTable label="Product List" headings={headings}>
        {visible.map((product) => {
          const editPath = `/commerce/products/${product.id}/edit`;
          const state = { listSearch: searchParams.toString() };
          const price = money.format(product.price);
          const category = (
            <span className="product-list-category">
              {product.category.replaceAll("-", " ")}
            </span>
          );
          const status = (
            <span
              className="commerce-stock"
              data-in-stock={product.availabilityStatus !== "Out of Stock"}
            >
              {product.availabilityStatus}
            </span>
          );
          return (
            <tr
              key={product.id}
              className="product-list-row"
              onClick={(event) => {
                event.currentTarget
                  .querySelector<HTMLButtonElement>(
                    ".product-list-detail-trigger",
                  )
                  ?.focus({ preventScroll: true });
                setSelectedProduct(product);
              }}
            >
              <td>
                <button
                  type="button"
                  className="commerce-list-identity product-list-detail-trigger"
                  aria-haspopup="dialog"
                >
                  <Avatar name={product.title} image={product.thumbnail} />
                  <span className="product-list-product">
                    <span className="product-list-name" title={product.title}>
                      {product.title}
                    </span>
                    <span className="product-list-summary">
                      <strong>{price}</strong>
                      <span>Qty {product.stock}</span>
                      {status}
                    </span>
                    <span className="product-list-attributes">
                      {category}
                      <span>SKU: {product.sku}</span>
                    </span>
                  </span>
                </button>
              </td>
              <td>{category}</td>
              <td>{product.stock}</td>
              <td>{product.sku}</td>
              <td>{price}</td>
              <td>{status}</td>
              <td>
                <div className="product-row-actions">
                  <Link
                    className="page-link"
                    aria-label={`Edit ${product.title}`}
                    to={editPath}
                    state={state}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="product-delete-button"
                    aria-label={`Delete ${product.title}`}
                    title="Delete product"
                    onClick={(event) => {
                      event.stopPropagation();
                      setDeleteCandidate(product);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
        {visible.length === 0 && (
          <tr>
            <td colSpan={headings.length}>
              {query
                ? "No products match your search."
                : "No products to display."}
            </td>
          </tr>
        )}
      </CommerceTable>
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
      {deleteCandidate && (
        <DeleteAlertCard
          message={`Are you sure you want to delete “${deleteCandidate.title}”?`}
          onCancel={() => setDeleteCandidate(null)}
          onConfirm={() => {
            setDeleteCandidate(null);
            deleteProduct(deleteCandidate);
          }}
        />
      )}
    </div>
  );
}
