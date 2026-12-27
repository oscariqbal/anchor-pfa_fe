// ui components
import { SidebarProvider } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator";

// layout components
import AppSidebar from "@/app/(protected)/appsidebar";

// custom components
import HeaderProtected from "@/app/(protected)/header";

// others
import { UserProvider } from "@/contexts/UserContext"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// APIs
import { getInternalApiBaseUrl } from "@/lib/api.server";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();

  const response = await fetch(`${getInternalApiBaseUrl()}/auth/me`, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store",
  })

  if (response.status === 401 || response.status === 403) {
    redirect("/login")
  }
    
  if (!response.ok) {
    throw new Error(`Auth check failed with status ${response.status}`)
  }

  const body = await response.json()
  const userData = body?.data ?? null

  if (!userData) {
    redirect("/login")
  }

  return (
    <UserProvider user={userData}>
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full min-w-0">
          <HeaderProtected />
          <Separator />
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </SidebarProvider>
    </UserProvider>
  )
}