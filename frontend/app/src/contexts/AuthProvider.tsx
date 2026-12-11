import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { apiClient } from "../api/ApiClient";
import * as authApi from "../api/AuthApi";
import { AuthContext } from "./AuthContext";

const TOKEN_KEY = "jean-claude-token";

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem(TOKEN_KEY),
  );
  const [isSessionExpired, setIsSessionExpired] = useState(false);

  useEffect(() => {
    apiClient.onUnauthorized = () => {
      sessionStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setIsSessionExpired(true);
    };

    return () => {
      apiClient.onUnauthorized = null;
    };
  }, []);

  async function login(username: string, password: string) {
    const data = await authApi.login({ username, password });
    sessionStorage.setItem(TOKEN_KEY, data.access_token);
    setToken(data.access_token);
    setIsSessionExpired(false);
  }

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setIsSessionExpired(false);
  }

  return (
    <AuthContext.Provider value={{ token, isSessionExpired, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}