const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!PUBLIC_API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export const PUBLIC_API_BASE_URL = PUBLIC_API_URL.replace(/\/+$/, "");