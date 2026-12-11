import { createContext } from "react";

export type AuthContextValue = {
  token: string | null;
  isSessionExpired: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);