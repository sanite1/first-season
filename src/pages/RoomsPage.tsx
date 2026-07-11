import { Link, useNavigate } from 'react-router-dom'
import { rooms } from '../data/rooms'
import { formatCurrency } from '../lib/format'
import { useBooking } from '../features/booking/context/BookingContext'

/** Full room catalogue: one wide card per room type. */
export default function RoomsPage() {
  const navigate = useNavigate()
  const { selectRoom } = useBooking()

  return (
    <div className="animate-fade pt-[70px]">
      <div className="bg-navy-800 px-6 py-[clamp(48px,7vw,84px)] text-white">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-xs tracking-[3px] text-gold-200">
            <Link to="/" className="text-gold-200">HOME</Link>
            <span className="mx-2">/</span>
            ROOMS
          </div>
          <h1 className="mt-3 font-display text-[clamp(38px,6vw,64px)] leading-[1.02] font-medium">
            Rooms &amp; Suites
          </h1>
          <p className="mt-3.5 max-w-[60ch] font-light text-white/70">
            Four ways to stay, each finished with the same care. Choose a room to see the full
            details, or reserve in a few steps. Rates shown per night.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1180px] flex-col gap-[26px] px-6 py-[clamp(40px,6vw,72px)]">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] overflow-hidden rounded-lg border border-navy-800/5 bg-white shadow-[0_18px_40px_rgba(20,33,58,0.12)]"
          >
            <div className="relative min-h-[280px]">
              <img
                src={room.image}
                alt={room.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5 flex items-baseline gap-1 rounded-sm bg-navy-900/85 px-3.5 py-1.5 text-gold-200">
                <span className="font-display text-[19px] font-semibold">
                  {formatCurrency(room.pricePerNight)}
                </span>
                <span className="text-[10px] tracking-wider text-white/60">/NIGHT</span>
              </div>
            </div>

            <div className="flex flex-col p-[clamp(24px,3vw,38px)]">
              <h2 className="font-display text-[clamp(26px,3.5vw,34px)] leading-none font-semibold">
                {room.name}
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[13px] text-navy-400">
                <span>{room.size}</span>
                <span className="text-gold-500">✦</span>
                <span>{room.beds}</span>
                <span className="text-gold-500">✦</span>
                <span>{room.capacityLabel}</span>
              </div>
              <p className="mt-3.5 flex-1 text-[15px] font-light text-navy-500">{room.short}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {room.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sand px-3 py-1.5 text-xs text-navy-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate(`/rooms/${room.id}`)}
                  className="cursor-pointer rounded-sm border border-navy-800/25 px-6 py-3 text-[13px] tracking-[1.5px] text-navy-800"
                >
                  VIEW DETAILS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    selectRoom(room)
                    navigate('/book', { state: { step: 2 } })
                  }}
                  className="btn-gold cursor-pointer rounded-sm px-7 py-3 text-[13px] font-semibold tracking-[1.5px] text-navy-800"
                >
                  BOOK THIS ROOM
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
