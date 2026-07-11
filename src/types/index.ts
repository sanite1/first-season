/** Shared domain types for the guest-facing site. */

export type RoomType = 'standard' | 'deluxe' | 'studio' | 'apartment'

export interface Room {
  id: string
  type: RoomType
  name: string
  /** One-line teaser shown on cards and the rooms list */
  short: string
  description: string
  pricePerNight: number
  maxGuests: number
  /** Display strings straight from the design, e.g. '22 m²', '1 Queen', '2 guests' */
  size: string
  beds: string
  capacityLabel: string
  tags: string[]
  features: string[]
  image: string
}

export type ExtraPricingUnit = 'per-stay' | 'per-night' | 'per-guest'

export interface Extra {
  id: string
  name: string
  price: number
  pricingUnit: ExtraPricingUnit
}

/** ISO date strings (yyyy-mm-dd) */
export interface StayDates {
  checkIn: string
  checkOut: string
}

export interface GuestDetails {
  fullName: string
  email: string
  phone: string
  specialRequests?: string
}

/** The in-progress booking a guest builds up across the wizard. */
export interface BookingDraft {
  /** yyyy-mm-dd, empty string = not chosen yet */
  checkIn: string
  checkOut: string
  adults: number
  children: number
  room: Room | null
  extraIds: string[]
  guestDetails: GuestDetails
}

export interface PriceBreakdown {
  nights: number
  roomTotal: number
  extrasTotal: number
  grandTotal: number
}

/** What the guest walks away with at the end of the flow. */
export interface BookingConfirmation {
  reference: string
  dates: StayDates
  adults: number
  children: number
  roomId: string
  roomName: string
  extraIds: string[]
  guestDetails: GuestDetails
  breakdown: PriceBreakdown
  /** Paystack transaction reference; absent when the guest pays at the property */
  paymentReference?: string
  createdAt: string
}

/** Returned by POST /api/payments/intent: where to send the guest to pay. */
export interface PaymentIntent {
  reference: string
  authorizationUrl: string
}
