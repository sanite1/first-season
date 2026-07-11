import { useState } from 'react'
import { Link } from 'react-router-dom'
import { hotel } from '../../data/hotel'
import logo from '../../assets/images/logo.png'

const navItems = [
  { to: '/#about', label: 'About' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/#amenities', label: 'Amenities' },
  { to: '/#gallery', label: 'Gallery' },
  { to: '/#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-navy-800/10 bg-cream-50/95 shadow-[0_2px_18px_rgba(20,33,58,0.06)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-6 py-3">
        <Link to="/" onClick={close} className="flex items-center gap-2.5 text-navy-800">
          <img
            src={logo}
            alt={hotel.fullName}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-navy-800/10"
          />
          <span className="flex flex-col justify-center">
            <span className="font-display text-[19px] leading-none font-semibold">
              {hotel.name}
            </span>
            <span className="mt-[4px] text-[8px] leading-none tracking-[2.5px] text-gold-600">
              {hotel.suffix}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 min-[881px]:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm tracking-wide text-navy-800/80 hover:text-gold-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/book"
            className="btn-gold rounded-sm border border-gold-500 px-5 py-2.5 text-[13px] font-semibold tracking-widest text-navy-800"
          >
            BOOK NOW
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-[42px] items-center justify-center rounded-sm border border-gold-600/40 text-lg text-gold-600 min-[881px]:hidden"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="flex flex-col bg-cream-50 px-6 pb-4 min-[881px]:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={close}
              className="border-b border-navy-800/10 py-3 text-navy-800/80"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/book"
            onClick={close}
            className="btn-gold mt-3 rounded-sm py-3 text-center font-semibold tracking-widest text-navy-800"
          >
            BOOK NOW
          </Link>
        </div>
      )}
    </nav>
  )
}
