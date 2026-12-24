// types
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function deleteTransaction(id: number): Promise<ReturnTypes> {
  return clientFetch(`/transactions/${id}`, {
    method: "DELETE",
  });
}
