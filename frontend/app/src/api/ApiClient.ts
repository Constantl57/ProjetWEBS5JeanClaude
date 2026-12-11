import type { ApiResponse } from "../types/api";
import { ApiError } from "./ApiError";
import { API_URL } from "./config";

type RequestOptions = {
  body?: unknown;
  token?: string | null;
};

class ApiClient {
  private readonly baseUrl: string;
  onUnauthorized: (() => void) | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  get<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>("GET", path, options);
  }

  post<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>("POST", path, options);
  }

  private async request<T>(
    method: string,
    path: string,
    { body, token }: RequestOptions,
  ): Promise<T> {
    const headers = new Headers({ Accept: "application/json" });
    if (body !== undefined) {
      headers.set("Content-Type", "application/json");
    }
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      throw new ApiError(0, "Network error");
    }

    let payload: ApiResponse<T>;
    try {
      payload = (await response.json()) as ApiResponse<T>;
    } catch {
      throw new ApiError(response.status, "Invalid response body");
    }
    
    if (response.status === 401 && token) {
      this.onUnauthorized?.();
    }

    if (!response.ok || !payload.success) {
      const message = payload.success ? "HTTP error" : payload.error;
      throw new ApiError(response.status, message);
    }

    return payload.data;
  }
}

export const apiClient = new ApiClient(API_URL);