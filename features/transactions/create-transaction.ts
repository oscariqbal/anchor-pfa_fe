// types
import { ReturnTypes } from "@/types/return.types";
import { CreateAPIType } from "@/features/transactions/types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function createTransaction(
  data: CreateAPIType
): Promise<ReturnTypes<CreateAPIType>> {
  return clientFetch<CreateAPIType>("/transactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
