// types
import { ReturnTypes } from "@/types/return.types";
import { UpdateAPIType } from "@/features/transactions/types";

// APIs
import { PUBLIC_API_BASE_URL } from "@/lib/api";

export default async function updateTransaction (data: UpdateAPIType, id: number): Promise<ReturnTypes<UpdateAPIType>> {
  try {
    const response = await fetch(`${PUBLIC_API_BASE_URL}/transactions/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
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