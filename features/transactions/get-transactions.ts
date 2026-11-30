// types
import { GetAllType } from "@/features/transactions/types";
import { ReturnTypes } from "@/types/return.types";

// APIs
import { PUBLIC_API_BASE_URL } from "@/lib/api";

export default async function getTransactions(query?: string): Promise<ReturnTypes<GetAllType>> {
  try {
    const response = await fetch(`${PUBLIC_API_BASE_URL}/transactions${query}`, {
      method: "GET",
      headers: {
        Cookie: cookieStore.toString(),
      },
      credentials: "include"
    });

    const body = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: body.message,
        errors: body.errors
      }
    }

    return {
      success: true,
      message: body.message,
      data: body.data
    }
  } catch (error) {
    return {
      success: false,
      message: "Network error",
      errors: {}
    }
  }
}
