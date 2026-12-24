// types
import { ReturnTypes } from "@/types/return.types";
import { UpdateType } from "@/features/wallets/types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function updateWallet(
  data: UpdateType,
  id: number
): Promise<ReturnTypes<UpdateType>> {
  return clientFetch<UpdateType>(`/wallets/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
