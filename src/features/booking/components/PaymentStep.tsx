import { formatCurrency } from '../../../lib/format'

/**
 * Payment via Paystack. The actual card/bank/USSD entry happens inside
 * Paystack's secure popup, opened when the guest hits PAY & CONFIRM.
 */
export default function PaymentStep({ amount }: { amount: number }) {
  return (
    <div>
      <h3 className="font-display text-[28px] font-semibold">Payment</h3>
      <p className="mt-1 text-sm text-navy-400">
        Pay securely with Paystack using your card, bank transfer or USSD.
      </p>

      <div className="mt-5 rounded-md border border-navy-800/15 bg-white p-6">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-navy-400">Amount due</span>
          <span className="font-display text-3xl text-navy-800">{formatCurrency(amount)}</span>
        </div>
        <div className="mt-4 border-t border-navy-800/10 pt-4 text-sm font-light text-navy-500">
          When you press <span className="font-medium">PAY &amp; CONFIRM</span>, you'll be taken
          to Paystack's secure checkout to complete your payment, then brought straight back here
          for your confirmation.
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-navy-400">
        <span className="text-gold-600">🔒</span>
        Payments are processed securely by Paystack, and we never see your card details. Prefer to
        pay at the property? Contact the front desk to reserve by phone.
      </div>
    </div>
  )
}
