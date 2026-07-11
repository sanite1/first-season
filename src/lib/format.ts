import { hotel } from '../data/hotel'

const currencyFormatter = new Intl.NumberFormat(hotel.locale, {
  style: 'currency',
  currency: hotel.currency,
  maximumFractionDigits: 0,
})

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount)
}

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString(hotel.locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** Number of nights between two yyyy-mm-dd dates. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  const msPerNight = 24 * 60 * 60 * 1000
  const start = new Date(`${checkIn}T00:00:00`)
  const end = new Date(`${checkOut}T00:00:00`)
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / msPerNight))
}
