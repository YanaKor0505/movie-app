import type { AuthUser } from "@/entities";
import { createContext } from "react";

type AuthContextValue = {
  user: AuthUser;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
