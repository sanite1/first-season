import type { BookingDraft, Extra, PriceBreakdown } from '../types'
import { getExtraById } from '../data/extras'
import { nightsBetween } from './format'

export function extraCost(extra: Extra, nights: number, guests: number): number {
  switch (extra.pricingUnit) {
    case 'per-night':
      return extra.price * nights
    case 'per-guest':
      return extra.price * guests
    case 'per-stay':
      return extra.price
  }
}

/**
 * Live running total for the booking flow.
 * Before dates are chosen the design still shows a 1-night total, so
 * nights is floored at 1 for display; step validation guarantees a real
 * stay of ≥ 1 night before anything is confirmed.
 */
export function calculateBreakdown(draft: BookingDraft): PriceBreakdown {
  const rawNights =
    draft.checkIn && draft.checkOut ? nightsBetween(draft.checkIn, draft.checkOut) : 0
  const nights = Math.max(rawNights, 1)
  const guests = draft.adults + draft.children
  const roomTotal = draft.room ? draft.room.pricePerNight * nights : 0
  const extrasTotal = draft.extraIds.reduce((total, id) => {
    const extra = getExtraById(id)
    return extra ? total + extraCost(extra, nights, guests) : total
  }, 0)

  return { nights, roomTotal, extrasTotal, grandTotal: roomTotal + extrasTotal }
}
