// types
import { ReturnTypes } from "@/types/return.types";
import { UpdateAPIType } from "@/features/transactions/types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function updateTransaction(
  data: UpdateAPIType,
  id: number
): Promise<ReturnTypes<UpdateAPIType>> {
  return clientFetch<UpdateAPIType>(`/transactions/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
