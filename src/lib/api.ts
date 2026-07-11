/**
 * Thin API client for the hotel-backend.
 *
 * In development, Vite proxies /api to http://localhost:4000 (see vite.config.ts).
 */
import type { BookingConfirmation, BookingDraft, Extra, PaymentIntent, Room } from '../types'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.message ?? `Request failed: ${response.status}`)
  }
  return response.json() as Promise<T>
}

export function getRooms(): Promise<Room[]> {
  return request<Room[]>('/rooms')
}

export function getRoom(id: string): Promise<Room> {
  return request<Room>(`/rooms/${id}`)
}

export function getExtras(): Promise<Extra[]> {
  return request<Extra[]>('/extras')
}

export function checkAvailability(params: {
  checkIn: string
  checkOut: string
  guests: number
}): Promise<{ availableRoomIds: string[] }> {
  const query = new URLSearchParams({
    checkIn: params.checkIn,
    checkOut: params.checkOut,
    guests: String(params.guests),
  })
  return request<{ availableRoomIds: string[] }>(`/availability?${query}`)
}

export function createBooking(draft: BookingDraft): Promise<BookingConfirmation> {
  return request<BookingConfirmation>('/bookings', {
    method: 'POST',
    body: JSON.stringify({
      dates: { checkIn: draft.checkIn, checkOut: draft.checkOut },
      adults: draft.adults,
      children: draft.children,
      roomId: draft.room?.id,
      extraIds: draft.extraIds,
      guestDetails: draft.guestDetails,
    }),
  })
}

export function getBooking(reference: string): Promise<BookingConfirmation> {
  return request<BookingConfirmation>(`/bookings/${reference}`)
}

function bookingPayload(draft: BookingDraft) {
  return {
    dates: { checkIn: draft.checkIn, checkOut: draft.checkOut },
    adults: draft.adults,
    children: draft.children,
    roomId: draft.room?.id,
    extraIds: draft.extraIds,
    guestDetails: draft.guestDetails,
  }
}

/**
 * Ask the backend to price the booking and initialize a Paystack transaction.
 * The guest is then redirected to the returned authorizationUrl to pay, and
 * Paystack sends them back to /book/verify with the reference.
 */
export function createPaymentIntent(draft: BookingDraft): Promise<PaymentIntent> {
  return request<PaymentIntent>('/payments/intent', {
    method: 'POST',
    body: JSON.stringify(bookingPayload(draft)),
  })
}

/** Back from Paystack: verify the payment landed and receive the confirmed booking. */
export function verifyPayment(reference: string): Promise<BookingConfirmation> {
  return request<BookingConfirmation>('/payments/verify', {
    method: 'POST',
    body: JSON.stringify({ reference }),
  })
}
