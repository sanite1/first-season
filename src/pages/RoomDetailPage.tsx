import { Link, useNavigate, useParams } from 'react-router-dom'
import { getRoomById } from '../data/rooms'
import { formatCurrency } from '../lib/format'
import { useBooking } from '../features/booking/context/BookingContext'
import DateRangePicker from '../components/ui/DateRangePicker'

/** Single room: hero image, specs, features, and a sticky reserve card. */
export default function RoomDetailPage() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const room = roomId ? getRoomById(roomId) : undefined
  const { draft, setCheckIn, setCheckOut, selectRoom } = useBooking()

  const bookThisRoom = () => {
    if (!room) return
    selectRoom(room)
    // This room is the choice, so skip the room step and land on the stay step.
    navigate('/book', { state: { step: 2 } })
  }

  if (!room) {
    return (
      <section className="mx-auto max-w-[1080px] px-6 py-32">
        <h1 className="font-display text-3xl">Room not found</h1>
        <Link to="/rooms" className="mt-4 inline-block text-gold-600 underline">
          Back to all rooms
        </Link>
      </section>
    )
  }

  return (
    <div className="animate-fade">
      <div className="relative h-[clamp(340px,52vh,560px)] overflow-hidden">
        <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,21,38,0.55)_0%,rgba(12,21,38,0.1)_45%,rgba(12,21,38,0.9)_100%)]" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1080px] px-6 pb-10 text-white">
            <div className="text-xs tracking-[3px] text-gold-200">
              <Link to="/" className="text-gold-200">HOME</Link>
              <span className="mx-2">/</span>
              <Link to="/rooms" className="text-gold-200">ROOMS</Link>
              <span className="mx-2">/</span>
              {room.name.toUpperCase()}
            </div>
            <h1 className="mt-3 font-display text-[clamp(36px,6vw,64px)] leading-none font-semibold">
              {room.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-[clamp(30px,4vw,54px)] px-6 py-[clamp(36px,5vw,60px)] lg:grid-cols-[minmax(0,1.8fr)_minmax(260px,1fr)]">
        <div>
          <p className="max-w-[62ch] text-[17px] font-light text-navy-500">{room.description}</p>

          <div className="mt-6 flex flex-wrap gap-8 border-y border-navy-800/10 py-5">
            <div>
              <div className="text-[11px] tracking-[2px] text-navy-400">SIZE</div>
              <div className="font-display text-2xl">{room.size}</div>
            </div>
            <div>
              <div className="text-[11px] tracking-[2px] text-navy-400">BED</div>
              <div className="font-display text-2xl">{room.beds}</div>
            </div>
            <div>
              <div className="text-[11px] tracking-[2px] text-navy-400">SLEEPS</div>
              <div className="font-display text-2xl">{room.capacityLabel}</div>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-4 text-xs tracking-[3px] text-gold-600">IN THIS ROOM</div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3">
              {room.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2.5 text-[15px] text-navy-500">
                  <span className="text-gold-500">✦</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link to="/rooms" className="text-[13px] tracking-[1.5px] text-gold-600">
              ← BACK TO ALL ROOMS
            </Link>
          </div>
        </div>

        <div className="sticky top-[90px] rounded-lg bg-navy-800 p-7 text-white">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[38px] text-gold-200">
              {formatCurrency(room.pricePerNight)}
            </span>
            <span className="text-xs tracking-[2px] text-white/60">/ NIGHT</span>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <DateRangePicker
              checkIn={draft.checkIn}
              checkOut={draft.checkOut}
              onCheckInChange={setCheckIn}
              onCheckOutChange={setCheckOut}
              variant="dark"
            />
          </div>
          <button
            type="button"
            onClick={bookThisRoom}
            className="btn-gold mt-4.5 w-full cursor-pointer rounded-sm p-[15px] text-sm font-semibold tracking-[1.5px] text-navy-800"
          >
            BOOK THIS ROOM
          </button>
          <div className="mt-3.5 text-center text-[11px] font-light text-white/45">
            Free cancellation up to 48h before arrival
          </div>
        </div>
      </div>
    </div>
  )
}
