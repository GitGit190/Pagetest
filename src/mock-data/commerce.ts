import type { Product } from "../type/product";

const catalog = [
  {
    name: "BKLGO Hoodie",
    sku: "243598234",
    price: 170750,
    category: "Clothing",
    stock: 12,
    inStock: true,
  },
  {
    name: "MacBook Pro",
    sku: "877712",
    price: 433060,
    category: "Electronics",
    stock: 63,
    inStock: false,
  },
  {
    name: "Metro Bar Stool",
    sku: "0134729",
    price: 320800,
    category: "Furniture",
    stock: 86,
    inStock: false,
  },
  {
    name: "Alchimia Chair",
    sku: "113213",
    price: 170750,
    category: "Furniture",
    stock: 22,
    inStock: true,
  },
  {
    name: "Fendi Gradient Coat",
    sku: "634729",
    price: 86000,
    category: "Clothing",
    stock: 31,
    inStock: false,
  },
  {
    name: "Off White Cotton",
    sku: "634729",
    price: 433060,
    category: "Clothing",
    stock: 23,
    inStock: true,
  },
  {
    name: "Y-3 Yohji Yamamoto",
    sku: "634729",
    price: 162700,
    category: "Shoes",
    stock: 31,
    inStock: true,
  },
  {
    name: "Fendi Gradient Coat",
    sku: "113213",
    price: 372000,
    category: "Clothing",
    stock: 34,
    inStock: false,
  },
  {
    name: "Metro Bar Stool",
    sku: "877712",
    price: 137500,
    category: "Furniture",
    stock: 59,
    inStock: true,
  },
  {
    name: "MacBook Pro",
    sku: "0134729",
    price: 327900,
    category: "Electronics",
    stock: 34,
    inStock: false,
  },
  {
    name: "BKLGO Hoodie",
    sku: "877712",
    price: 205500,
    category: "Clothing",
    stock: 41,
    inStock: false,
  },
  {
    name: "Alchimia Chair",
    sku: "634729",
    price: 103600,
    category: "Furniture",
    stock: 21,
    inStock: true,
  },
];

export const initialProducts: Product[] = catalog.map(
  ({ name, sku, price, category, stock, inStock }, index) => ({
    id: index + 1,
    title: name,
    category,
    stock,
    sku,
    price,
    availabilityStatus: inStock ? "In Stock" : "Out of Stock",
    description: "",
    thumbnail: "",
  }),
);

type OrderStatus = "Paid" | "Canceled" | "Refunded" | "Delivered";

type Order = {
  id: string;
  number: number;
  product: string;
  sku: string;
  customer: string;
  avatar?: string;
  email: string;
  date: string;
  status: OrderStatus;
  price: number;
};

const customers = [
  ["David", "Paid", 1],
  ["Warner", "Canceled", 2],
  ["Smith", "Refunded", 3],
  ["Devo", "Paid", 4],
  ["Victory", "Paid", 5],
  ["Henry", "Canceled", 6],
  ["Mark", "Refunded", 7],
  ["Anderson", "Refunded", 8],
  ["John", "Paid", 9],
  ["Duplesis", "Canceled", 10],
  ["Miz", "Canceled", 11],
  ["Watson", "Refunded", 1],
] as const;

export const orders: Order[] = catalog.map(({ name, sku, price }, index) => {
  const [customer, status, avatar] = customers[index];
  const number = 10421 + index;
  return {
    id: String(number),
    number,
    product: name,
    sku,
    customer,
    avatar: `${import.meta.env.BASE_URL}product-avatars/${avatar}.png`,
    email: customer.toLowerCase() + "@gmail.com",
    date: "2023-01-" + (12 + index),
    status,
    price,
  };
});

export const demoOrder: Order = {
  id: "demo",
  number: 10421,
  product: "Camera",
  sku: "EL005",
  customer: "Oliver Liam",
  email: "Oliver.viking@burrito.com",
  date: "2022-12-25",
  status: "Delivered",
  price: 200,
};

export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatProductPrice(product: Product, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency ?? "USD",
    ...(compact && { minimumFractionDigits: 0 }),
  }).format(product.price);
}

export const orderDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});
