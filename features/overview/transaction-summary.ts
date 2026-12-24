// types
import { ReturnTypes } from "@/types/return.types";
import { GetSummaryType } from "@/features/overview/types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function transactionSummary(
  query: string
): Promise<ReturnTypes<GetSummaryType>> {
  return clientFetch<GetSummaryType>(`/transactions/summary${query}`, {
    method: "GET",
    cache: "no-store",
  });
}
