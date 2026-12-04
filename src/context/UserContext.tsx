import { createContext, useContext, useState, type ReactNode } from "react";
import { demoUserProfile } from "../mock-data/users";
import { userProfileSchema, type UserProfile } from "../type/user";

const storageKey = "week3.demoUser";

const UserContext = createContext<{
  user: UserProfile | null;
  signIn: (email: string) => void;
  signOut: () => void;
} | null>(null);

function readUser() {
  try {
    const result = userProfileSchema.safeParse(
      JSON.parse(sessionStorage.getItem(storageKey) ?? "null"),
    );
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(readUser);

  function signIn(email: string) {
    const profile: UserProfile = {
      ...demoUserProfile,
      username: email.split("@")[0],
      email,
    };
    sessionStorage.setItem(storageKey, JSON.stringify(profile));
    setUser(profile);
  }

  function signOut() {
    sessionStorage.removeItem(storageKey);
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider.");
  return context;
}
