// types
import { RegisterReqType } from "@/features/auth/types";
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function regist(data: RegisterReqType): Promise<ReturnTypes> {
  return clientFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
    redirectOnUnauthorized: false,
  });
}
