import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getRoomById } from '../data/rooms'
import { nightsBetween } from '../lib/format'
import type { BookingConfirmation, PaymentIntent } from '../types'
import { createBooking, createPaymentIntent } from '../lib/api'
import { useBooking } from '../features/booking/context/BookingContext'
import { validateStep } from '../features/booking/validation'
import { datesLabel, guestsLabel } from '../features/booking/labels'
import BookingShell from '../features/booking/components/BookingShell'
import StepsBar from '../features/booking/components/StepsBar'
import StayStep from '../features/booking/components/StayStep'
import RoomStep from '../features/booking/components/RoomStep'
import DetailsStep from '../features/booking/components/DetailsStep'
import PaymentStep from '../features/booking/components/PaymentStep'
import SummarySidebar from '../features/booking/components/SummarySidebar'

/**
 * The booking wizard: room → stay → details → payment. Paying redirects the
 * guest to Paystack's hosted checkout; Paystack then sends them back to
 * /book/verify, where the payment is confirmed with Paystack before the
 * booking is finalised. Pay-at-property bookings go straight to
 * /book/confirmed.
 */
export default function BookingPage() {
  const { draft, breakdown, ...actions } = useBooking()
  const navigate = useNavigate()
  const location = useLocation()

  // Room detail hands over with its room already chosen → start at the stay step.
  const requestedStep = (location.state as { step?: number } | null)?.step
  const [step, setStep] = useState(requestedStep === 2 && !validateStep(1, draft) ? 2 : 1)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const nights = draft.checkIn && draft.checkOut ? nightsBetween(draft.checkIn, draft.checkOut) : 0

  const nextLabel =
    step === 1 ? 'YOUR STAY →' : step === 2 ? 'GUEST DETAILS →' : step === 3 ? 'PAYMENT →' : 'PAY & CONFIRM'

  /** Wrap a context setter so edits clear the current error. */
  const editing = <A extends unknown[]>(setter: (...args: A) => void) => {
    return (...args: A) => {
      setError(null)
      setter(...args)
    }
  }

  /** Book without payment: API first, local demo confirmation as the last resort. */
  const bookWithoutPayment = async (): Promise<BookingConfirmation> => {
    try {
      return await createBooking(draft)
    } catch (apiError) {
      // The prototype must never fail a demo: if the API is unreachable,
      // fall back to a locally generated confirmation (same shape).
      console.warn('Booking API unavailable, using local confirmation:', apiError)
      return {
        reference: 'FS-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
        dates: { checkIn: draft.checkIn, checkOut: draft.checkOut },
        adults: draft.adults,
        children: draft.children,
        roomId: draft.room!.id,
        roomName: draft.room!.name,
        extraIds: draft.extraIds,
        guestDetails: draft.guestDetails,
        breakdown,
        createdAt: new Date().toISOString(),
      }
    }
  }

  const confirmBooking = async () => {
    setSubmitting(true)

    // Ask the backend to price the stay and initialize a Paystack transaction.
    // Fails when Paystack keys aren't configured (or the API is down);
    // the booking then confirms without an online payment.
    let intent: PaymentIntent | null = null
    try {
      intent = await createPaymentIntent(draft)
    } catch (intentError) {
      console.warn('Paystack unavailable, confirming without payment:', intentError)
    }

    if (intent) {
      // Off to Paystack's hosted checkout; it redirects back to /book/verify.
      // The button stays disabled while the browser navigates away.
      window.location.assign(intent.authorizationUrl)
      return
    }

    try {
      const confirmed = await bookWithoutPayment()
      actions.reset()
      navigate('/book/confirmed', { state: { confirmation: confirmed } })
    } catch (bookingError) {
      console.error('Could not confirm the booking:', bookingError)
      setError('Something went wrong while confirming your booking. Please try again.')
      setSubmitting(false)
    }
  }

  const next = () => {
    if (submitting) return
    const validationError = validateStep(step, draft)
    if (validationError) {
      setError(validationError)
      return
    }
    setError(null)
    if (step < 4) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    } else {
      void confirmBooking()
    }
  }

  const back = () => {
    setError(null)
    setStep((s) => Math.max(1, s - 1))
    window.scrollTo(0, 0)
  }

  return (
    <BookingShell>
      <StepsBar current={step} />

      <div className="p-[clamp(24px,3.5vw,36px)]">
        <div className="grid grid-cols-1 gap-[clamp(22px,3vw,40px)] md:grid-cols-[minmax(0,1.6fr)_minmax(240px,1fr)]">
          <div>
            {step === 1 && (
              <RoomStep
                roomId={draft.room?.id ?? ''}
                onSelect={editing((roomId: string) => {
                  const room = getRoomById(roomId)
                  if (room) actions.selectRoom(room)
                })}
              />
            )}
            {step === 2 && (
              <StayStep
                checkIn={draft.checkIn}
                checkOut={draft.checkOut}
                adults={String(draft.adults)}
                children={String(draft.children)}
                nights={Math.max(nights, 0)}
                onChange={editing((field, value: string) => {
                  if (field === 'checkIn') actions.setCheckIn(value)
                  else if (field === 'checkOut') actions.setCheckOut(value)
                  else if (field === 'adults') actions.setAdults(Number(value))
                  else actions.setChildren(Number(value))
                })}
              />
            )}
            {step === 3 && (
              <DetailsStep
                name={draft.guestDetails.fullName}
                email={draft.guestDetails.email}
                phone={draft.guestDetails.phone}
                requests={draft.guestDetails.specialRequests ?? ''}
                selectedExtraIds={draft.extraIds}
                onChange={editing((field, value: string) => {
                  if (field === 'name') actions.setGuestField('fullName', value)
                  else if (field === 'email') actions.setGuestField('email', value)
                  else if (field === 'phone') actions.setGuestField('phone', value)
                  else actions.setGuestField('specialRequests', value)
                })}
                onToggleExtra={editing(actions.toggleExtra)}
              />
            )}
            {step === 4 && <PaymentStep amount={breakdown.grandTotal} />}

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-[3px] border border-gold-600/40 bg-cream-100 px-4 py-3 text-sm text-navy-800"
              >
                <span className="mr-2 text-gold-600">✦</span>
                {error}
              </div>
            )}
          </div>

          <SummarySidebar
            roomName={draft.room?.name ?? 'Select a room'}
            datesLabel={datesLabel(draft.checkIn, draft.checkOut)}
            nightsLabel={`${breakdown.nights} night${breakdown.nights === 1 ? '' : 's'}`}
            guestsLabel={guestsLabel(draft.adults, draft.children)}
            roomTotal={breakdown.roomTotal}
            extrasTotal={breakdown.extrasTotal}
            grandTotal={breakdown.grandTotal}
          />
        </div>

        <div className="mt-7 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            onClick={back}
            className={`cursor-pointer rounded-sm border border-navy-800/25 px-6 py-3.5 text-sm tracking-wider text-navy-800 ${
              step === 1 ? 'invisible' : 'visible'
            }`}
          >
            ← BACK
          </button>
          <button
            type="button"
            onClick={next}
            disabled={submitting}
            className="btn-gold cursor-pointer rounded-sm px-9 py-3.5 text-sm font-semibold tracking-[1.5px] text-navy-800 disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? 'STARTING PAYMENT…' : nextLabel}
          </button>
        </div>
      </div>
    </BookingShell>
  )
}
