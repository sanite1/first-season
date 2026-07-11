import type { BookingDraft } from '../../types'
import { nightsBetween } from '../../lib/format'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

/** The stay: dates must be real and at least one night. */
export function validateStay(draft: BookingDraft): string | null {
  if (!draft.checkIn || !draft.checkOut) {
    return 'Please choose your check-in and check-out dates.'
  }
  if (draft.checkIn < todayIso()) {
    return 'Check-in cannot be in the past.'
  }
  if (nightsBetween(draft.checkIn, draft.checkOut) < 1) {
    return 'Check-out must be at least one night after check-in.'
  }
  return null
}

/** The room: one must be chosen and it must fit the party. */
export function validateRoom(draft: BookingDraft): string | null {
  if (!draft.room) {
    return 'Please select a room to continue.'
  }
  const guests = draft.adults + draft.children
  if (guests > draft.room.maxGuests) {
    return `The ${draft.room.name} sleeps up to ${draft.room.maxGuests} guests. Please pick a larger room or adjust your party.`
  }
  return null
}

/** Guest details for the reservation. */
export function validateGuestDetails(draft: BookingDraft): string | null {
  const { fullName, email, phone } = draft.guestDetails
  if (!fullName.trim()) {
    return 'Please enter the guest name.'
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Please enter a valid email address.'
  }
  if (phone.trim().length < 7) {
    return 'Please enter a valid phone number.'
  }
  return null
}

/**
 * Validate everything up to and including the given wizard step.
 * Step order: 1 choose room, 2 your stay, 3 guest details, 4 payment.
 */
export function validateStep(step: number, draft: BookingDraft): string | null {
  if (step >= 1) {
    const error = validateRoom(draft)
    if (error) return error
  }
  if (step >= 2) {
    const error = validateStay(draft)
    if (error) return error
  }
  if (step >= 3) {
    const error = validateGuestDetails(draft)
    if (error) return error
  }
  // Step 4 (payment) happens inside the Paystack popup, so there is nothing to validate here.
  return null
}
