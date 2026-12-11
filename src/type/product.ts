import { z } from "zod";

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
  availabilityStatus: string;
  thumbnail: string;
  rating?: number;
  tags?: string[];
  brand?: string;
  images?: string[];
  currency?: "USD" | "EUR" | "VND";
  weight?: number;
  size?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  dribble?: string;
  behance?: string;
  ui8?: string;
};

export const productSchema = z.object({
  weight: z.number().nonnegative().optional(),
  size: z.string().optional(),
  currency: z.enum(["USD", "EUR", "VND"]).optional(),
  tags: z.array(z.string()).optional(),
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  dribble: z.string().optional(),
  behance: z.string().optional(),
  ui8: z.string().optional(),
  title: z.string().trim().min(1, "validation.enterAProductName"),
  category: z.string().trim().min(1, "validation.enterACategory"),
  description: z.string().trim(),
  thumbnail: z
    .string()
    .trim()
    .refine(
      (value) =>
        !value ||
        /^https?:\/\/[^\s]+$/i.test(value) ||
        /^data:image\/(jpeg|png);base64,[a-z0-9+/=]+$/i.test(value),
      "validation.enterAValidHttpOrHttpsImage",
    ),
  sku: z.string().trim().min(1, "validation.enterASku"),
  stock: z.number({ error: "validation.enterAWholeQuantity" }).int().min(0),
  availabilityStatus: z.enum(["In Stock", "Low Stock", "Out of Stock"]),
  price: z.number({ error: "validation.enterAValidPrice" }).min(0),
});

export type ProductValues = z.infer<typeof productSchema>;

export const emptyProduct: ProductValues = {
  title: "",
  category: "",
  description: "",
  thumbnail: "",
  sku: "",
  stock: 0,
  availabilityStatus: "In Stock",
  price: 0,
};
