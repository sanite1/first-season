import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import type { BookingConfirmation } from '../types'
import BookingShell from '../features/booking/components/BookingShell'
import ConfirmationStep from '../features/booking/components/ConfirmationStep'
import { datesLabel, guestsLabel } from '../features/booking/labels'

/**
 * The final confirmation, reached after a verified payment (or a
 * pay-at-property booking). The confirmation travels in navigation state;
 * landing here without one (e.g. a page reload) returns to the wizard.
 */
export default function BookingConfirmedPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const confirmation = (location.state as { confirmation?: BookingConfirmation } | null)
    ?.confirmation

  if (!confirmation) {
    return <Navigate to="/book" replace />
  }

  return (
    <BookingShell>
      <div className="p-[clamp(24px,3.5vw,36px)]">
        <ConfirmationStep
          reference={confirmation.reference}
          guestName={confirmation.guestDetails.fullName}
          roomName={confirmation.roomName}
          datesLabel={datesLabel(confirmation.dates.checkIn, confirmation.dates.checkOut)}
          guestsLabel={guestsLabel(confirmation.adults, confirmation.children)}
          grandTotal={confirmation.breakdown.grandTotal}
          paymentReference={confirmation.paymentReference}
          onDone={() => navigate('/')}
        />
      </div>
    </BookingShell>
  )
}
