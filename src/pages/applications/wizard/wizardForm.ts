import { z } from "zod";

export const wizardSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  email: z.email("Enter a valid email address."),
  birthday: z.string(),
  profileCity: z.string(),
  postalCode: z.string().trim().min(1, "Enter your postal code."),
  interests: z.array(z.string()).min(1, "Select at least one interest."),
  street: z.string().trim().min(1, "Enter your street name."),
  streetNumber: z.string(),
  city: z.string().trim().min(1, "Enter your city."),
  country: z.string(),
});
export type WizardValues = z.infer<typeof wizardSchema>;
