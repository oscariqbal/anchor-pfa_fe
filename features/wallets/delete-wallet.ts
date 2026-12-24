// types
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function deleteyWallet(id: number): Promise<ReturnTypes> {
  return clientFetch(`/wallets/${id}`, {
    method: "DELETE",
  });
}
