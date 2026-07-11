import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { hotel } from '../../../data/hotel'
import logo from '../../../assets/images/logo.png'

/** The booking card chrome shared by the wizard, verify and confirmed pages. */
export default function BookingShell({ children }: { children: ReactNode }) {
  return (
    <div className="animate-fade min-h-screen bg-sand pt-[70px]">
      <div className="mx-auto max-w-[1000px] px-6 pt-[clamp(28px,4vw,48px)] pb-20">
        <Link to="/" className="text-[13px] tracking-[1.5px] text-gold-600">
          ← BACK TO SITE
        </Link>

        <div className="mt-4 overflow-hidden rounded-lg bg-cream-50 shadow-[0_24px_60px_rgba(20,33,58,0.14)]">
          <div className="flex items-center gap-3 bg-navy-800 px-7 py-5 text-white">
            <img src={logo} alt="" className="h-10 w-10 rounded-full" />
            <div>
              <div className="font-display text-[22px] leading-none">Reserve your stay</div>
              <div className="mt-1 text-[11px] tracking-[2px] text-gold-200">
                {hotel.fullName.toUpperCase()}
              </div>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
