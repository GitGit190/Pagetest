import { z } from "zod";

export const userProfileSchema = z.object({
  username: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  image: z.string(),
  phone: z.string(),
  address: z.object({
    city: z.string(),
    country: z.string(),
    postalCode: z.string(),
  }),
});

export type UserProfile = z.infer<typeof userProfileSchema>;
