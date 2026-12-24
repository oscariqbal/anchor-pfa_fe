// types
import { LoginReqType } from "@/features/auth/types";
import { ReturnTypes } from "@/types/return.types";

// APIs
import { clientFetch } from "@/lib/api";

export default async function login(data: LoginReqType): Promise<ReturnTypes> {
  return clientFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
    redirectOnUnauthorized: false,
  });
}
