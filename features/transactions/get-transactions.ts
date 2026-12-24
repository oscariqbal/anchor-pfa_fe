// types
import { GetAllType } from "@/features/transactions/types";
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function getTransactions(
  query: string = ""
): Promise<ReturnTypes<GetAllType>> {
  return clientFetch<GetAllType>(`/transactions${query}`, {
    method: "GET",
  });
}
