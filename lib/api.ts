import { ReturnTypes } from "@/types/return.types";

const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!PUBLIC_API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export const PUBLIC_API_BASE_URL = PUBLIC_API_URL.replace(/\/+$/, "");

type ClientFetchOptions = RequestInit & {
  redirectOnUnauthorized?: boolean;
};

export async function clientFetch<T = unknown>(
  endpoint: string,
  options: ClientFetchOptions = {}
): Promise<ReturnTypes<T>> {
  const { redirectOnUnauthorized = true, headers, ...fetchOptions } = options;

  try {
    const response = await fetch(`${PUBLIC_API_BASE_URL}${endpoint}`, {
      ...fetchOptions,
      headers: {
        ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      credentials: "include",
    });

    if (
      response.status === 401 &&
      redirectOnUnauthorized &&
      typeof window !== "undefined"
    ) {
      window.location.replace("/login");
      return {
        success: false,
        message: "Session expired. Redirecting to login...",
        errors: {},
      };
    }

    const body = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: body.message || "Request failed",
        errors: body.errors ?? {},
      };
    }

    return {
      success: true,
      message: body.message,
      data: body.data,
    };
  } catch {
    return {
      success: false,
      message: "Network error",
      errors: {},
    };
  }
}
