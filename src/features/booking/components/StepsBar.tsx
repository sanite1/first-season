const STEPS = [
  { full: 'CHOOSE ROOM', short: 'ROOM' },
  { full: 'YOUR STAY', short: 'STAY' },
  { full: 'GUEST DETAILS', short: 'DETAILS' },
  { full: 'PAYMENT', short: 'PAYMENT' },
]

export default function StepsBar({ current }: { current: number }) {
  return (
    <div className="flex gap-1.5 px-7 pt-5">
      {STEPS.map((step, i) => {
        const active = i + 1 <= current
        return (
          <div key={step.full} className="flex min-w-0 flex-1 flex-col gap-2">
            <div
              className={`h-[3px] rounded-sm ${active ? 'bg-gold-500' : 'bg-navy-800/15'}`}
            />
            <div
              className={`truncate text-[9px] tracking-wider sm:text-[11px] sm:tracking-[1.5px] ${active ? 'text-navy-800' : 'text-navy-300'}`}
            >
              <span className="sm:hidden">{step.short}</span>
              <span className="hidden sm:inline">{step.full}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
