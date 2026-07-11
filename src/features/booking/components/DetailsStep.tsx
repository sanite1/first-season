import { extras } from '../../../data/extras'
import { formatCurrency } from '../../../lib/format'

const inputClass = 'rounded-sm border border-navy-800/20 bg-white p-3 text-navy-800'
const labelClass = 'flex flex-col gap-1.5'
const captionClass = 'text-[11px] tracking-[2px] text-navy-400'

interface DetailsStepProps {
  name: string
  email: string
  phone: string
  requests: string
  selectedExtraIds: string[]
  onChange: (field: 'name' | 'email' | 'phone' | 'requests', value: string) => void
  onToggleExtra: (extraId: string) => void
}

export default function DetailsStep({
  name,
  email,
  phone,
  requests,
  selectedExtraIds,
  onChange,
  onToggleExtra,
}: DetailsStepProps) {
  return (
    <div>
      <h3 className="font-display text-[28px] font-semibold">Guest details</h3>
      <p className="mt-1 text-sm text-navy-400">Who's the reservation for?</p>

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <label className={labelClass}>
          <span className={captionClass}>FULL NAME</span>
          <input
            value={name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="Jane Doe"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span className={captionClass}>EMAIL</span>
          <input
            value={email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="you@email.com"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span className={captionClass}>PHONE</span>
          <input
            value={phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+000 000 0000"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span className={captionClass}>SPECIAL REQUESTS</span>
          <input
            value={requests}
            onChange={(e) => onChange('requests', e.target.value)}
            placeholder="Late check in, high floor…"
            className={inputClass}
          />
        </label>
      </div>

      <div className="mt-5 text-xs tracking-[3px] text-gold-600">ENHANCE YOUR STAY</div>
      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5">
        {extras.map((extra) => {
          const on = selectedExtraIds.includes(extra.id)
          return (
            <div
              key={extra.id}
              role="checkbox"
              aria-checked={on}
              aria-label={extra.name}
              tabIndex={0}
              onClick={() => onToggleExtra(extra.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onToggleExtra(extra.id)
                }
              }}
              className={`flex cursor-pointer items-center justify-between rounded-[3px] px-4 py-3 ${
                on ? 'border border-gold-500 bg-cream-100' : 'border border-navy-800/15 bg-white'
              }`}
            >
              <div>
                <div className="text-sm font-medium text-navy-800">{extra.name}</div>
                <div className="text-xs text-navy-400">
                  {formatCurrency(extra.price)}
                  {extra.pricingUnit === 'per-night' ? ' / night' : ''}
                </div>
              </div>
              <span className={`text-base ${on ? 'text-gold-600' : 'text-navy-300'}`}>
                {on ? '✓' : '+'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
