import type { UserProfile } from "../type/user";

export const demoUserProfile: Omit<UserProfile, "email" | "username"> = {
  firstName: "Arda",
  lastName: "Cruz",
  image: "",
  phone: "",
  address: { city: "Berlin", country: "Germany", postalCode: "" },
};
