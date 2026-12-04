import {
  configureStore,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { initialProducts } from "./mock-data/commerce";
import { initialProjects, type Project } from "./mock-data/projects";
import {
  productSchema,
  type Product,
  type ProductValues,
} from "./type/product";

const projects = createSlice({
  name: "projects",
  initialState: initialProjects,
  reducers: {
    projectAdded(state, action: PayloadAction<Project>) {
      state.unshift(action.payload);
    },
  },
});

const productsKey = "week3.localProducts";

function readProducts(value: unknown): Product[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.filter(
    (product) =>
      Number.isSafeInteger(product?.id) &&
      productSchema.safeParse(product).success,
  );
}

function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(productsKey);
    if (saved !== null)
      return readProducts(JSON.parse(saved)) ?? initialProducts;

    // Keep locally created items from the old catalog. Positive IDs belonged to
    // the previous catalog and cannot be applied to the restored demo products.
    const previous = JSON.parse(
      localStorage.getItem("week3.productChanges") ?? "null",
    );
    const changes =
      readProducts(Array.isArray(previous) ? previous : previous?.changes) ??
      [];
    const localProducts = changes.filter(({ id }) => id < 0);
    return [...localProducts, ...initialProducts];
  } catch {
    return initialProducts;
  }
}

const products = createSlice({
  name: "products",
  initialState: loadProducts,
  reducers: {
    productsSaved(_state, action: PayloadAction<Product[]>) {
      return action.payload;
    },
  },
});

export const { projectAdded } = projects.actions;
export const store = configureStore({
  reducer: { projects: projects.reducer, products: products.reducer },
});
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector =
  useSelector.withTypes<ReturnType<typeof store.getState>>();

function persistProducts(productsList: Product[]) {
  localStorage.setItem(productsKey, JSON.stringify(productsList));
  store.dispatch(products.actions.productsSaved(productsList));
}

export function saveProduct(product: Product) {
  const current = store.getState().products;
  if (!current.some(({ id }) => id === product.id)) {
    throw new Error("Product was deleted.");
  }
  persistProducts(
    current.map((item) => (item.id === product.id ? product : item)),
  );
}

export function removeProduct(id: number) {
  persistProducts(
    store.getState().products.filter((product) => product.id !== id),
  );
}

export function addProduct(values: ProductValues) {
  const current = store.getState().products;
  const id = current.reduce(
    (nextId, item) => Math.max(nextId, item.id + 1),
    Date.now(),
  );
  persistProducts([{ ...values, id }, ...current]);
}
