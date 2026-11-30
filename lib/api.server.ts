import "server-only"

const INTERNAL_API_URL = process.env.INTERNAL_API_URL;

if (!INTERNAL_API_URL) {
  throw new Error("INTERNAL_API_URL is not configured");
}

export const INTERNAL_API_BASE_URL = INTERNAL_API_URL.replace(/\/+$/, "");