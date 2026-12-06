// custom components
import HeaderPublic from "@/app/(public)/header";
import FooterPublic from "@/app/(public)/footer";

// APIs
import { getInternalApiBaseUrl } from "@/lib/api.server";

// others
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function PublicLayout({ children } : { children: React.ReactNode }) {
  const cookieStore = await cookies()
  let isAuthenticated = false
  try {
    const response = await fetch(`${getInternalApiBaseUrl()}/auth/me`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    })

    isAuthenticated = response.ok
  } catch (error) {
    isAuthenticated=false
  }

  if (isAuthenticated) {
    redirect("/overview")
  }

  return (
    <>
      <HeaderPublic />
        {children}
      <FooterPublic />
    </>
  )
}