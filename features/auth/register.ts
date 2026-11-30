// types
import { RegisterReqType } from "@/features/auth/types";
import { ReturnTypes } from "@/types/return.types";

// APIs
import { PUBLIC_API_BASE_URL } from "@/lib/api";

export default async function regist (data: RegisterReqType): Promise<ReturnTypes> {
  try {
    const response = await fetch(`${PUBLIC_API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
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