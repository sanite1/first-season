import DateRangePicker from '../../../components/ui/DateRangePicker'

const inputClass = 'rounded-sm border border-navy-800/20 bg-white p-3 text-navy-800'
const labelClass = 'flex flex-col gap-1.5'
const captionClass = 'text-[11px] tracking-[2px] text-navy-400'

interface StayStepProps {
  checkIn: string
  checkOut: string
  adults: string
  children: string
  nights: number
  onChange: (field: 'checkIn' | 'checkOut' | 'adults' | 'children', value: string) => void
}

export default function StayStep({ checkIn, checkOut, adults, children, nights, onChange }: StayStepProps) {
  return (
    <div>
      <h3 className="font-display text-[28px] font-semibold">Your stay</h3>
      <p className="mt-1 text-sm text-navy-400">When would you like to visit?</p>

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
        <DateRangePicker
          checkIn={checkIn}
          checkOut={checkOut}
          onCheckInChange={(value) => onChange('checkIn', value)}
          onCheckOutChange={(value) => onChange('checkOut', value)}
          variant="light"
          fieldClassName={labelClass}
        />
        <label className={labelClass}>
          <span className={captionClass}>ADULTS</span>
          <select
            value={adults}
            onChange={(e) => onChange('adults', e.target.value)}
            className={inputClass}
          >
            {['1', '2', '3', '4'].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          <span className={captionClass}>CHILDREN</span>
          <select
            value={children}
            onChange={(e) => onChange('children', e.target.value)}
            className={inputClass}
          >
            {['0', '1', '2', '3'].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 rounded-[3px] bg-sand px-4 py-3.5 text-sm text-navy-500">
        {nights > 0
          ? `${nights} night${nights === 1 ? '' : 's'} selected`
          : 'Choose your dates to see availability and pricing.'}
      </div>
    </div>
  )
}
