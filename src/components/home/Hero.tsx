import { useNavigate } from 'react-router-dom'
import { hotel } from '../../data/hotel'
import { useBooking } from '../../features/booking/context/BookingContext'
import DateRangePicker from '../ui/DateRangePicker'

const HERO_IMG =
  'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1800'

/**
 * Full-height hero with the availability bar. The bar writes straight into
 * the shared booking draft: the wizard opens at room choice, with these
 * dates and guests already filled in at the stay step.
 */
export default function Hero() {
  const navigate = useNavigate()
  const { draft, setCheckIn, setCheckOut, setAdults } = useBooking()

  const checkAvailability = () => {
    navigate('/book')
  }

  return (
    <section id="top" className="relative flex min-h-[96vh] items-end overflow-hidden">
      <img
        src={HERO_IMG}
        alt=""
        className="animate-slow-zoom absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,21,38,0.65)_0%,rgba(12,21,38,0.45)_45%,rgba(12,21,38,0.9)_100%)]" />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 pt-28 pb-14 text-white">
        <div className="animate-rise">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-11 bg-gold-500" />
            <span className="text-xs tracking-[5px] text-gold-200">WELCOME TO FIRST SEASON</span>
          </div>
          <h1 className="max-w-[14ch] font-display text-[clamp(42px,7vw,84px)] leading-[1.02] font-medium tracking-wide text-balance [text-shadow:0_2px_18px_rgba(12,21,38,0.55)]">
            {hotel.tagline}
          </h1>
          <p className="mt-5 max-w-[52ch] text-[clamp(15px,1.6vw,18px)] font-light text-white/95 [text-shadow:0_1px_12px_rgba(12,21,38,0.65)]">
            {hotel.intro}
          </p>
          <div className="mt-5 flex items-center gap-2.5 text-xl tracking-[6px] text-gold-200">
            ★ ★ ★
          </div>
        </div>

        <div className="animate-rise-late mt-12 grid grid-cols-2 items-end gap-3.5 rounded-md bg-cream-50/95 p-4 shadow-[0_30px_60px_rgba(0,0,0,0.35)] sm:mt-9 sm:flex sm:flex-wrap">
          <DateRangePicker
            checkIn={draft.checkIn}
            checkOut={draft.checkOut}
            onCheckInChange={setCheckIn}
            onCheckOutChange={setCheckOut}
            variant="light"
            fieldClassName="flex min-w-0 flex-col gap-1.5 sm:min-w-[150px] sm:flex-1"
          />
          <label className="col-span-2 flex flex-col gap-1.5 sm:min-w-[130px] sm:flex-1">
            <span className="text-[11px] tracking-[2px] text-navy-400">GUESTS</span>
            <select
              value={String(draft.adults)}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="rounded-sm border border-navy-800/20 bg-white p-3 text-sm text-navy-800"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </label>
          <button
            type="button"
            onClick={checkAvailability}
            className="btn-gold col-span-2 cursor-pointer rounded-sm px-5 py-3.5 text-sm font-semibold tracking-[1.5px] whitespace-nowrap text-navy-800 sm:min-w-[180px] sm:flex-1"
          >
            CHECK AVAILABILITY
          </button>
        </div>
      </div>
    </section>
  )
}
