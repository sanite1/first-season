import { hotel } from '../../data/hotel'

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

function MapPinIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-6 py-[clamp(64px,9vw,120px)]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[clamp(32px,5vw,64px)]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gold-500" />
            <span className="text-xs tracking-[4px] text-gold-600">GET IN TOUCH</span>
          </div>
          <h2 className="font-display text-[clamp(30px,4.5vw,50px)] leading-[1.08] font-medium">
            Visit us or say hello.
          </h2>
          <p className="mt-4 max-w-[48ch] font-light text-navy-500">
            Reservations, events, or a quick question? Our front desk is here around the clock.
          </p>

          <div className="mt-7 flex flex-col gap-4">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 text-gold-600">
                <MapPinIcon />
              </span>
              <div>
                <div className="font-medium">Address</div>
                <div className="text-[15px] font-light text-navy-400">
                  {hotel.address.line1}
                  <br />
                  {hotel.address.line2}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 text-gold-600">
                <PhoneIcon />
              </span>
              <div>
                <div className="font-medium">Phone</div>
                <div className="text-[15px] font-light text-navy-400">
                  {hotel.phone}
                  <br />
                  WhatsApp: {hotel.whatsapp}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 text-gold-600">
                <MailIcon />
              </span>
              <div>
                <div className="font-medium">Email</div>
                <div className="text-[15px] font-light text-navy-400">{hotel.email}</div>
              </div>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-4">
              <a
                href={hotel.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-navy-800/20 px-4 py-2 text-xs tracking-[2px] text-navy-800"
              >
                WHATSAPP
              </a>
              <a
                href={hotel.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-navy-800/20 px-4 py-2 text-xs tracking-[2px] text-navy-800"
              >
                INSTAGRAM
              </a>
              <a
                href={hotel.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-navy-800/20 px-4 py-2 text-xs tracking-[2px] text-navy-800"
              >
                TIKTOK
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-md bg-navy-800 p-[clamp(26px,4vw,40px)] text-white">
          <h3 className="font-display text-[26px] font-medium">Send a message</h3>
          <div className="mt-5 flex flex-col gap-3.5">
            <input
              placeholder="Full name"
              aria-label="Full name"
              className="rounded-sm border border-white/15 bg-white/5 p-3 text-sm text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
            />
            <input
              placeholder="Email address"
              aria-label="Email address"
              className="rounded-sm border border-white/15 bg-white/5 p-3 text-sm text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
            />
            <textarea
              placeholder="How can we help?"
              aria-label="Message"
              rows={4}
              className="resize-y rounded-sm border border-white/15 bg-white/5 p-3 text-sm text-white placeholder:text-white/40 focus:border-gold-500 focus:outline-none"
            />
            <button
              type="button"
              className="btn-gold cursor-pointer rounded-sm p-3.5 font-semibold tracking-[1.5px] text-navy-800"
            >
              SEND MESSAGE
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
