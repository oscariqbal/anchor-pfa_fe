'use client'
// ui components
import { Card, CardContent } from "@/components/ui/card"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

// api
import getTransactions from "@/features/transactions/get-transactions";

// types
import { GetAllType } from "@/features/transactions/types";

// others
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function ViewTransactions() {
  // await new Promise((resolve) => setTimeout(resolve, 5000))
  const [page, setPage] = useState<number>(1)
  const [data, setData] = useState<GetAllType | null>(null)

  useEffect(() => {
    async function fetchTransaction() {
      const result = await getTransactions(`?page=${page}`)

      // throw new Error()
      if (result.success) {
        setData(result.data)
        
      } else {
        throw new Error(result.message)
      }
    }

    fetchTransaction()
  }, [page])

  const totalPages = data ? Math.ceil(data?.totalItems / 20) : 0

  return (
    <div className="flex flex-col gap-8">
      {data?.items && (
        <>
          <div className="flex flex-col gap-2">
            {data.items.map(({ id, type, amount, note, datetime, sourceWallet, destinationWallet }) => (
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
                        "text-right",
                        type === "INCOME" && "text-green-500",
                        type === "EXPENSE" && "text-red-500",
                        type === "TRANSFER" && "text-yellow-500"
                        )}>Rp. {amount}</p>
                      <p className="text-right text-muted-foreground">{datetime}</p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
          <p>Total items: {data.totalItems}</p>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              {page >= 5 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              {Array.from(
                {length: Math.min(5, totalPages)}, (_, index) => {
                  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4))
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
              {totalPages >= 5 && (
                <>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationLink onClick={(event) => {
                    event.preventDefault() 
                    setPage(totalPages)
                    }} 
                    isActive={page === totalPages}>
                    {totalPages}
                  </PaginationLink>
                </>
              )}
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </>
      )}
    </div>
  );
}