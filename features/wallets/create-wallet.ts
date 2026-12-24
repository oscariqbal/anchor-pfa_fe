// types
import { ReturnTypes } from "@/types/return.types";
import { CreateType } from "@/features/wallets/types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function createWallet(
  data: CreateType
): Promise<ReturnTypes<CreateType>> {
  return clientFetch<CreateType>("/wallets", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
