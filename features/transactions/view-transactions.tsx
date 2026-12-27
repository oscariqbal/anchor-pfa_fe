'use client'
// ui components
import { Card, CardContent } from "@/components/ui/card"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Button } from "@/components/ui/button";

// api
import getTransactions from "@/features/transactions/get-transactions";

// types
import { GetAllType, GetType } from "@/features/transactions/types";

// others
import Link from "next/link";
import { cn, formatRupiah } from "@/lib/utils";
import { format, isSameDay, subDays } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { useState, useEffect } from "react";
import { useUser } from "@/contexts/UserContext";

function formatDateGroupLabel(zonedDate: Date, nowZoned: Date, yesterdayZoned: Date): string {
  if (isSameDay(zonedDate, nowZoned)) return "Today";
  if (isSameDay(zonedDate, yesterdayZoned)) return "Yesterday";
  return format(zonedDate, "dd MMM yyyy");
}

function groupTransactionsByDate(items: GetType[], timezone: string) {
  const nowZoned = toZonedTime(new Date(), timezone);
  const yesterdayZoned = subDays(nowZoned, 1);
  const groups = new Map<string, { label: string; items: { item: GetType; time: string }[] }>();

  for (const item of items) {
    const zonedDate = toZonedTime(item.datetime, timezone);
    const key = format(zonedDate, "yyyy-MM-dd");
    const existing = groups.get(key);

    if (existing) {
      existing.items.push({ item, time: format(zonedDate, "HH:mm") });
    } else {
      groups.set(key, {
        label: formatDateGroupLabel(zonedDate, nowZoned, yesterdayZoned),
        items: [{ item, time: format(zonedDate, "HH:mm") }],
      });
    }
  }

  return Array.from(groups.entries()).map(([key, value]) => ({ key, ...value }));
}

export default function ViewTransactions() {
  const user = useUser();
  // await new Promise((resolve) => setTimeout(resolve, 5000))
  const [page, setPage] = useState<number>(1)
  const [data, setData] = useState<GetAllType | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [retryCount, setRetryCount] = useState<number>(0)

  useEffect(() => {
    let isCancelled = false

    async function fetchTransaction() {
      setIsLoading(true)
      setError(null)

      const result = await getTransactions(`?page=${page}`)

      if (isCancelled) return
      if (result.success) {
        setData(result.data)
      } else {
        setError(result.message)
      }

      setIsLoading(false)
    }

    fetchTransaction()

    return () => {
      isCancelled = true
    }
  }, [page, retryCount])

  const totalPages = data ? Math.ceil(data.totalItems / 20) : 0
  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4))
  const endPage = Math.min(totalPages, startPage + 4)

  const groupedTransactions = data?.items
    ? groupTransactionsByDate(data.items, user.timezone)
    : [];

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading transactions...</p>
  }

  if (error) {
    return (
      <div className="border border-border rounded-sm bg-destructive/10 p-8 flex flex-col gap-4 justify-center items-center">
        <p className="text-center text-destructive">{error}</p>
        <Button className="cursor-pointer" onClick={() => setRetryCount((c) => c + 1)}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {data?.items && (
        <>
          <div className="flex flex-col gap-6">
            {groupedTransactions.map(({ key, label, items }) => (
              <div key={key} className="flex flex-col gap-2">
                <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
                {items.map(({ item: { id, type, amount, note, sourceWallet, destinationWallet }, time }) => (
                  <div key={id}>
                    <Link href={`/transactions/${id}`}>
                      <Card size="sm" className="rounded-md">
                        <CardContent className="grid grid-flow-col grid-rows-2">
                          { sourceWallet && destinationWallet ? (
                            <p>{sourceWallet.name} to {destinationWallet.name}</p>
                          ) : sourceWallet ? (
                            <p>{sourceWallet.name}</p>
                          ) : destinationWallet ? (
                            <p>{destinationWallet.name}</p>
                          ) : (
                            <p></p>
                          )}
                          <p className="text-muted-foreground">{note}</p>
                          <p className={cn(
                            "text-right tabular-nums",
                            type === "INCOME" && "text-emerald-600 dark:text-emerald-400",
                            type === "EXPENSE" && "text-rose-600 dark:text-rose-400",
                            type === "TRANSFER" && "text-amber-600 dark:text-amber-400"
                            )}>
                            {formatRupiah(amount)}
                          </p>
                          <p className="text-right text-muted-foreground">{time}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p>Total items: {data.totalItems}</p>
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    aria-disabled={page <= 1}
                    className={page <= 1 ? "pointer-events-none opacity-50" : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      if (page > 1) setPage(page - 1)
                    }}
                  />
                </PaginationItem>
                {startPage > 1 && (
                  <>
                    <PaginationItem>
                      <PaginationLink
                        href="#"
                        onClick={(event) => {
                          event.preventDefault()
                          setPage(1)
                        }}
                        isActive={page === 1}
                      >
                        1
                      </PaginationLink>
                    </PaginationItem>
                    {startPage > 2 && (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    )}
                  </>
                )}
                {Array.from(
                  { length: endPage - startPage + 1 },
                  (_, index) => {
                    const pageNumber = startPage + index

                    return (
                      <PaginationItem key={pageNumber}>
                        <PaginationLink
                          href="#"
                          onClick={(event) => {
                            event.preventDefault()
                            setPage(pageNumber)
                          }}
                          isActive={page === pageNumber}
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  }
                )}
                {endPage < totalPages && (
                  <>
                    {endPage < totalPages - 1 && (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    )}
                    <PaginationItem>
                      <PaginationLink
                        href="#"
                        onClick={(event) => {
                          event.preventDefault()
                          setPage(totalPages)
                        }}
                        isActive={page === totalPages}
                      >
                        {totalPages}
                      </PaginationLink>
                    </PaginationItem>
                  </>
                )}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    aria-disabled={page >= totalPages}
                    className={page >= totalPages ? "pointer-events-none opacity-50" : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      if (page < totalPages) setPage(page + 1)
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}