import { z } from "zod";

export const wizardSchema = z.object({
  firstName: z.string().trim().min(1, "validation.enterYourFirstName"),
  lastName: z.string().trim().min(1, "validation.enterYourLastName"),
  email: z.email("validation.enterAValidEmailAddress"),
  birthday: z.string(),
  profileCity: z.string(),
  postalCode: z.string().trim().min(1, "validation.enterYourPostalCode"),
  interests: z.array(z.string()).min(1, "validation.selectAtLeastOneInterest"),
  street: z.string().trim().min(1, "validation.enterYourStreetName"),
  streetNumber: z.string(),
  city: z.string().trim().min(1, "validation.enterYourCity"),
  country: z.string(),
});
export type WizardValues = z.infer<typeof wizardSchema>;
