import type {
  LoginRequest,
  RegisterRequest,
  Token,
  UserPublic,
} from "../types/api";
import { apiClient } from "./ApiClient";

export function register(body: RegisterRequest) {
  return apiClient.post<UserPublic>("/auth/register", { body });
}

export function login(body: LoginRequest) {
  return apiClient.post<Token>("/auth/login", { body });
}