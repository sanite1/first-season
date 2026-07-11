import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import BookingShell from '../features/booking/components/BookingShell'
import { verifyPayment } from '../lib/api'

/**
 * Where Paystack sends the guest after checkout (callback_url). The
 * reference arrives in the query string; we ask our backend to confirm with
 * Paystack that the money actually landed, and only then move on to the
 * confirmation page.
 */
export default function VerifyPaymentPage() {
  const [searchParams] = useSearchParams()
  const reference = searchParams.get('reference') ?? searchParams.get('trxref') ?? ''
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const started = useRef(false)

  const runVerify = useCallback(async () => {
    if (!reference) {
      setError('We could not find a payment reference in this link.')
      return
    }
    setError(null)
    try {
      const confirmation = await verifyPayment(reference)
      navigate('/book/confirmed', { state: { confirmation }, replace: true })
    } catch (verifyError) {
      console.error('Payment verification failed:', verifyError)
      setError(
        verifyError instanceof Error
          ? verifyError.message
          : 'We could not verify the payment right now.',
      )
    }
  }, [reference, navigate])

  useEffect(() => {
    if (!started.current) {
      started.current = true
      void runVerify()
    }
  }, [runVerify])

  return (
    <BookingShell>
      <div className="p-[clamp(24px,3.5vw,36px)] py-16 text-center">
        {error === null ? (
          <>
            <div
              aria-hidden="true"
              className="mx-auto h-[74px] w-[74px] animate-spin rounded-full border-4 border-gold-500/25 border-t-gold-500"
            />
            <h3 className="mt-6 font-display text-[32px] font-semibold">
              Verifying your payment
            </h3>
            <p className="mx-auto mt-2 max-w-[44ch] font-light text-navy-500">
              We're confirming with Paystack that your payment was received. This only takes a
              moment, so please don't close this page.
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-gold-600 text-[34px] text-gold-600">
              !
            </div>
            <h3 className="mt-6 font-display text-[32px] font-semibold">
              We couldn't verify your payment
            </h3>
            <p className="mx-auto mt-2 max-w-[48ch] font-light text-navy-500">{error}</p>
            {reference && (
              <button
                type="button"
                onClick={() => void runVerify()}
                className="btn-gold mt-6 cursor-pointer rounded-sm px-9 py-3.5 text-sm font-semibold tracking-[1.5px] text-navy-800"
              >
                TRY AGAIN
              </button>
            )}
            <p className="mx-auto mt-6 max-w-[48ch] text-sm font-light text-navy-400">
              If you were charged, don't worry: your money is safe with Paystack. Contact the
              front desk quoting the payment reference below and we'll sort it out.
            </p>
            <div className="mt-4">
              <Link to="/book" className="text-[13px] tracking-[1.5px] text-gold-600">
                ← BACK TO BOOKING
              </Link>
            </div>
          </>
        )}

        {reference && (
          <div className="mt-7 inline-block rounded-md border border-dashed border-gold-500 bg-sand px-8 py-4">
            <div className="text-[11px] tracking-[3px] text-gold-600">PAYMENT REFERENCE</div>
            <div className="font-display text-2xl tracking-[2px] text-navy-800">{reference}</div>
          </div>
        )}
      </div>
    </BookingShell>
  )
}
