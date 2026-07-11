import { Link, useNavigate } from 'react-router-dom'
import { rooms } from '../../data/rooms'
import { formatCurrency } from '../../lib/format'
import { useBooking } from '../../features/booking/context/BookingContext'

export default function RoomsTeaser() {
  const navigate = useNavigate()
  const { selectRoom } = useBooking()

  return (
    <section className="bg-sand py-[clamp(64px,9vw,120px)] text-navy-800">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-px w-[34px] bg-gold-500" />
              <span className="text-xs tracking-[4px] text-gold-600">ACCOMMODATION</span>
            </div>
            <h2 className="font-display text-[clamp(30px,4.5vw,50px)] leading-[1.05] font-medium">
              Rooms &amp; Suites
            </h2>
          </div>
          <Link
            to="/rooms"
            className="border-b border-gold-600/50 pb-1 text-[13px] tracking-[2px] text-gold-600"
          >
            VIEW ALL ROOMS &amp; RATES →
          </Link>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-[18px] overflow-x-auto pb-2 min-[701px]:grid min-[701px]:grid-cols-4 min-[701px]:overflow-visible min-[701px]:pb-0">
          {rooms.map((room) => (
            <div
              key={room.id}
              role="link"
              tabIndex={0}
              aria-label={`${room.name} details`}
              onClick={() => navigate(`/rooms/${room.id}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate(`/rooms/${room.id}`)
              }}
              className="w-[min(78vw,300px)] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[14px] bg-white shadow-[0_10px_26px_rgba(20,33,58,0.1)] transition-all duration-250 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(20,33,58,0.18)] min-[701px]:w-auto"
            >
              <div className="relative mx-2.5 mt-2.5 h-[190px] overflow-hidden rounded-[10px]">
                <img src={room.image} alt={room.name} loading="lazy" className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-baseline gap-1 rounded-full bg-cream-50/95 px-3 py-1 text-navy-800">
                  <span className="font-display text-sm font-semibold">
                    {formatCurrency(room.pricePerNight)}
                  </span>
                  <span className="text-[9px] text-navy-400">/night</span>
                </div>
              </div>
              <div className="px-5 pt-4 pb-5">
                <h3 className="font-display text-[22px] leading-tight font-semibold text-navy-800">
                  {room.name}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11.5px] text-navy-400">
                  <span>{room.size}</span>
                  <span className="text-gold-500">✦</span>
                  <span>{room.beds}</span>
                  <span className="text-gold-500">✦</span>
                  <span>{room.capacityLabel}</span>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-navy-800/10 pt-3.5">
                  <span className="text-xs tracking-wider text-gold-600">VIEW DETAILS</span>
                  <button
                    type="button"
                    title="Reserve"
                    onClick={(e) => {
                      e.stopPropagation()
                      selectRoom(room)
                      navigate('/book', { state: { step: 2 } })
                    }}
                    className="btn-gold h-[38px] w-[38px] shrink-0 cursor-pointer rounded-full text-[15px] text-navy-800"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
