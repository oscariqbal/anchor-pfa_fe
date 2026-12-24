"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({ error, reset }: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full border border-border rounded-sm bg-destructive/10 p-8 flex flex-col gap-4 justify-center items-center text-center">
        <h1 className="text-xl md:text-2xl font-semibold text-destructive">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground">
          Unable to load this page right now. Please try again in a moment.
        </p>
        <Button className="cursor-pointer" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </main>
  )
}
