import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Product name is required"),

  brand: z.string().min(1, "Brand is required"),

  category: z.string().min(1, "Category is required"),

  subCategory: z.string().min(1, "Sub category is required"),

  price: z.coerce.number().min(1, "Price must be greater than 0"),

  currency: z.string(),

  inStock: z.boolean(),

  stockQty: z.coerce.number(),
});
