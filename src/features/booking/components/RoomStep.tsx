import { rooms } from '../../../data/rooms'
import { formatCurrency } from '../../../lib/format'

interface RoomStepProps {
  roomId: string
  onSelect: (roomId: string) => void
}

export default function RoomStep({ roomId, onSelect }: RoomStepProps) {
  return (
    <div>
      <h3 className="font-display text-[28px] font-semibold">Choose your room</h3>
      <p className="mt-1 text-sm text-navy-400">Select the category that suits you.</p>

      <div role="radiogroup" aria-label="Room category" className="mt-5 flex flex-col gap-3">
        {rooms.map((room) => {
          const selected = room.id === roomId
          return (
            <div
              key={room.id}
              role="radio"
              aria-checked={selected}
              tabIndex={0}
              onClick={() => onSelect(room.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(room.id)
                }
              }}
              className={`flex cursor-pointer items-center gap-4 rounded-md p-3.5 ${
                selected
                  ? 'border-2 border-gold-500 bg-cream-100'
                  : 'border border-navy-800/15 bg-white'
              }`}
            >
              <div className="h-[70px] w-[72px] shrink-0 overflow-hidden rounded-[3px] sm:w-[88px]">
                <img src={room.image} alt={room.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-xl font-semibold">{room.name}</div>
                <div className="text-[13px] font-light text-navy-400">
                  {room.size} · {room.beds} · {room.capacityLabel}
                </div>
                <div className="mt-1 font-display text-lg text-navy-800 sm:hidden">
                  {formatCurrency(room.pricePerNight)}
                  <span className="ml-1 font-sans text-[11px] tracking-wider text-navy-400">
                    /NIGHT
                  </span>
                </div>
              </div>
              <div className="hidden text-right sm:block">
                <div className="font-display text-[22px] text-navy-800">
                  {formatCurrency(room.pricePerNight)}
                </div>
                <div className="text-[11px] tracking-wider text-navy-400">/NIGHT</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
