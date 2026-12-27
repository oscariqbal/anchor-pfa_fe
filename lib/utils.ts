import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatRupiah(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined) {
    return "-"
  }

  const value = Number(amount)
  if (Number.isNaN(value)) {
    return "-"
  }

  return rupiahFormatter.format(value)
}
