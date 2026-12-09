import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SearchIcon from "@/assets/search.svg?react";
import { Avatar } from "@/component/Avatar";
import { CommerceTable } from "@/component/CommerceTable";
import { DeleteAlertCard } from "@/component/DeleteAlertCard";
import { ProductDetail } from "@/component/ProductDetail";
import { formatProductPrice, initialProducts } from "@/mock-data/commerce";
import { removeProduct, useAppSelector } from "@/store";
import type { Product } from "@/type/product";
import "./ProductListPage.css";

const headings = ["Product", "Category", "Quantity", "Sku", "Salary", "Status"];
const pageSize = 12;
const demoAvatars = new Map(initialProducts.map(({ id }) => [
  id, `${import.meta.env.BASE_URL}product-avatars/${id}.png`,
]));

export default function ProductListPage() {
  const catalog = useAppSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Product | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const term = query.trim().toLowerCase();
  const products = catalog.filter((product) =>
    [product.title, product.description, product.category, product.sku,
      product.brand, ...(product.tags ?? [])].some((value) =>
      value?.toLowerCase().includes(term)),
  );
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const requestedPage = Number(searchParams.get("page"));
  const page = Number.isSafeInteger(requestedPage)
    ? Math.min(totalPages, Math.max(1, requestedPage))
    : 1;
  const start = (page - 1) * pageSize;

  function goToPage(nextPage: number) {
    const params = new URLSearchParams(searchParams);
    if (nextPage === 1) params.delete("page");
    else params.set("page", String(nextPage));
    setSearchParams(params);
  }

  return (
    <div className="product-list">
      <header className="top-bar">
        <h1 className="page-heading">Product List</h1>
        <form className="top-bar-search" role="search" onSubmit={(event) => {
          event.preventDefault();
          const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
          setSearchParams(value ? { q: value } : {});
        }}>
          <input key={query} type="search" name="q" defaultValue={query}
            aria-label="Search products" placeholder="Search anything here..." />
          <button type="submit" aria-label="Search"><SearchIcon /></button>
        </form>
      </header>
      {deleteError && <p className="page-feedback" role="alert">{deleteError}</p>}
      <CommerceTable label="Product List" headings={headings}>
        {products.slice(start, start + pageSize).map((product) => (
          <tr key={product.id} onClick={() => setSelectedProduct(product)}>
            <td>
              <button type="button" className="commerce-list-identity" aria-haspopup="dialog">
                <Avatar name={product.title} image={product.thumbnail || demoAvatars.get(product.id)} />
                <span className="truncate">{product.title}</span>
              </button>
            </td>
            <td className="capitalize">{product.category.replaceAll("-", " ")}</td>
            <td>{product.stock}</td>
            <td>{product.sku}</td>
            <td>{formatProductPrice(product, true)}</td>
            <td><span className="commerce-stock"
              data-in-stock={product.availabilityStatus !== "Out of Stock"}>
              {product.availabilityStatus}
            </span></td>
          </tr>
        ))}
        {products.length === 0 && (
          <tr><td colSpan={headings.length}>
            {query ? "No products match your search." : "No products to display."}
          </td></tr>
        )}
      </CommerceTable>
      {totalPages > 1 && (
        <nav className="page-actions mt-4" aria-label="Product pagination">
          <button disabled={page === 1} onClick={() => goToPage(page - 1)}>Previous</button>
          <span aria-live="polite">{page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => goToPage(page + 1)}>Next</button>
        </nav>
      )}
      {selectedProduct && (
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)}>
          <Link className="page-button" to={`/commerce/products/${selectedProduct.id}/edit`}
            state={{ listSearch: searchParams.toString() }}>Edit</Link>
          <button className="page-button" data-variant="outline" onClick={() => {
            setDeleteCandidate(selectedProduct);
            setSelectedProduct(null);
          }}>Delete</button>
        </ProductDetail>
      )}
      {deleteCandidate && (
        <DeleteAlertCard
          message={`Are you sure you want to delete “${deleteCandidate.title}”?`}
          onCancel={() => setDeleteCandidate(null)}
          onConfirm={() => {
            setDeleteError("");
            try {
              removeProduct(deleteCandidate.id);
            } catch {
              setDeleteError(`Could not delete "${deleteCandidate.title}". Please try again.`);
            }
            setDeleteCandidate(null);
          }}
        />
      )}
    </div>
  );
}
