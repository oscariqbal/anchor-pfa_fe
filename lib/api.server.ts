import "server-only"

export function getInternalApiBaseUrl(): string {
  const internalApiUrl = process.env.INTERNAL_API_URL;

  if (!internalApiUrl) {
    throw new Error("INTERNAL_API_URL is not configured");
  }

  return internalApiUrl.replace(/\/+$/, "");
}