import { Link } from 'react-router-dom'
import { hotel } from '../../data/hotel'
import logo from '../../assets/images/logo.png'

export default function Footer() {
  return (
    <footer className="bg-navy-900 px-6 pt-14 pb-8 text-white/70">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-9 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-[46px] w-[46px] rounded-full" />
            <span className="font-display text-[22px] text-white">{hotel.name}</span>
          </div>
          <p className="mt-4 max-w-[34ch] text-sm font-light">
            A new season of refined, warm hospitality. Three star comfort, suite level care.
          </p>
          <div className="mt-4 tracking-[5px] text-gold-200">★ ★ ★</div>
        </div>

        <div>
          <div className="mb-4 text-xs tracking-[3px] text-gold-500">EXPLORE</div>
          <div className="flex flex-col gap-2.5 text-sm font-light">
            <Link to="/#about" className="hover:text-white">About</Link>
            <Link to="/rooms" className="hover:text-white">Rooms &amp; Suites</Link>
            <Link to="/#amenities" className="hover:text-white">Amenities</Link>
            <Link to="/#gallery" className="hover:text-white">Gallery</Link>
          </div>
        </div>

        <div>
          <div className="mb-4 text-xs tracking-[3px] text-gold-500">RESERVATIONS</div>
          <div className="flex flex-col gap-2.5 text-sm font-light">
            <Link to="/book" className="hover:text-white">Book a room</Link>
            <Link to="/#contact" className="hover:text-white">Contact front desk</Link>
            <a href={hotel.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={hotel.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-white">
              TikTok
            </a>
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <div className="mb-4 text-xs tracking-[3px] text-gold-500">NEWSLETTER</div>
          <p className="mb-3 text-sm font-light">Seasonal offers, direct to your inbox.</p>
          <div className="flex gap-2">
            <input
              placeholder="Your email"
              aria-label="Email for newsletter"
              className="min-w-0 flex-1 rounded-sm border border-white/15 bg-white/5 p-2.5 text-[13px] text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
            />
            <button
              type="button"
              aria-label="Subscribe"
              className="rounded-sm bg-gold-500 px-4 font-semibold text-navy-800"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1240px] flex-wrap justify-between gap-2.5 border-t border-white/10 pt-5 text-xs text-white/45">
        <span>© {new Date().getFullYear()} {hotel.fullName}. All rights reserved.</span>
        <span>Sample concept design · not an official booking channel</span>
      </div>
    </footer>
  )
}
