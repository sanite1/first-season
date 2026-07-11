import { formatCurrency } from '../../../lib/format'

interface SummarySidebarProps {
  roomName: string
  datesLabel: string
  nightsLabel: string
  guestsLabel: string
  roomTotal: number
  extrasTotal: number
  grandTotal: number
}

export default function SummarySidebar({
  roomName,
  datesLabel,
  nightsLabel,
  guestsLabel,
  roomTotal,
  extrasTotal,
  grandTotal,
}: SummarySidebarProps) {
  return (
    <div className="h-fit rounded-md bg-navy-800 p-6 text-white">
      <div className="text-xs tracking-[3px] text-gold-200">YOUR SELECTION</div>
      <div className="mt-4 font-display text-[26px] leading-tight">{roomName}</div>

      <div className="mt-4 flex flex-col gap-2.5 text-sm font-light text-white/75">
        <div className="flex justify-between">
          <span>Dates</span>
          <span className="text-white">{datesLabel}</span>
        </div>
        <div className="flex justify-between">
          <span>Nights</span>
          <span className="text-white">{nightsLabel}</span>
        </div>
        <div className="flex justify-between">
          <span>Guests</span>
          <span className="text-white">{guestsLabel}</span>
        </div>
        <div className="flex justify-between">
          <span>Room total</span>
          <span className="text-white">{formatCurrency(roomTotal)}</span>
        </div>
        {extrasTotal > 0 && (
          <div className="flex justify-between">
            <span>Add-ons</span>
            <span className="text-white">{formatCurrency(extrasTotal)}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-4">
        <span className="text-[13px] tracking-wider text-white/70">TOTAL</span>
        <span className="font-display text-3xl text-gold-200">{formatCurrency(grandTotal)}</span>
      </div>
      <div className="mt-4 text-[11px] font-light text-white/45">
        Taxes included. Free cancellation up to 48h before arrival.
      </div>
    </div>
  )
}
