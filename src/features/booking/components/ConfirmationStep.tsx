import { formatCurrency } from '../../../lib/format'

interface ConfirmationStepProps {
  reference: string
  guestName: string
  roomName: string
  datesLabel: string
  guestsLabel: string
  grandTotal: number
  paymentReference?: string
  onDone: () => void
}

export default function ConfirmationStep({
  reference,
  guestName,
  roomName,
  datesLabel,
  guestsLabel,
  grandTotal,
  paymentReference,
  onDone,
}: ConfirmationStepProps) {
  return (
    <div className="py-5 text-center">
      <div className="btn-gold mx-auto flex h-[74px] w-[74px] items-center justify-center rounded-full text-[34px] text-navy-800">
        ✓
      </div>
      <h3 className="mt-5 font-display text-[32px] font-semibold">Reservation confirmed</h3>
      <p className="mx-auto mt-2 max-w-[44ch] font-light text-navy-500">
        Thank you, {guestName || 'guest'}. A confirmation has been sent to your email. We can't
        wait to welcome you.
      </p>

      <div className="mt-5 inline-block rounded-md border border-dashed border-gold-500 bg-sand px-8 py-4">
        <div className="text-[11px] tracking-[3px] text-gold-600">BOOKING REFERENCE</div>
        <div className="font-display text-3xl tracking-[2px] text-navy-800">{reference}</div>
      </div>

      <div className="mx-auto mt-6 max-w-[420px] rounded-md border border-navy-800/10 bg-white p-5 text-left">
        <div className="flex justify-between py-1.5 text-sm">
          <span className="text-navy-400">Room</span>
          <span>{roomName}</span>
        </div>
        <div className="flex justify-between py-1.5 text-sm">
          <span className="text-navy-400">Dates</span>
          <span>{datesLabel}</span>
        </div>
        <div className="flex justify-between py-1.5 text-sm">
          <span className="text-navy-400">Guests</span>
          <span>{guestsLabel}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-navy-800/10 pt-2.5 font-semibold">
          <span>Total</span>
          <span>{formatCurrency(grandTotal)}</span>
        </div>
        <div className="mt-2 flex justify-between pt-1 text-sm">
          <span className="text-navy-400">Payment</span>
          <span>{paymentReference ? 'Paid via Paystack' : 'Pay at the property'}</span>
        </div>
        {paymentReference && (
          <div className="flex justify-between py-1.5 text-sm">
            <span className="text-navy-400">Payment ref</span>
            <span>{paymentReference}</span>
          </div>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={onDone}
          className="mt-6 cursor-pointer rounded-sm bg-navy-800 px-10 py-3.5 tracking-[1.5px] text-white"
        >
          DONE
        </button>
      </div>
    </div>
  )
}
