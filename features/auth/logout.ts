// types
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function logout(): Promise<ReturnTypes> {
  return clientFetch("/auth/logout", {
    method: "POST",
  });
}
