import { useState } from 'react'

interface PhotoAmenity {
  kind: 'photo'
  icon: string
  title: string
  blurb: string
  image: string
}

interface CardAmenity {
  kind: 'card'
  icon: string
  title: string
  blurb: string
}

type Amenity = PhotoAmenity | CardAmenity

const amenities: Amenity[] = [
  {
    kind: 'photo',
    icon: '❦',
    title: 'Restaurant & Bar',
    blurb: 'All day dining and a curated bar list.',
    image: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  {
    kind: 'photo',
    icon: '≈',
    title: 'Swimming Pool',
    blurb: 'Outdoor pool and sun deck.',
    image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  {
    kind: 'photo',
    icon: '✦',
    title: 'Spa & Wellness',
    blurb: 'Treatments, sauna and steam.',
    image: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  { kind: 'card', icon: '◈', title: 'Fitness Center', blurb: '24 hour modern gym.' },
  {
    kind: 'photo',
    icon: '✆',
    title: 'Room Service',
    blurb: 'Whatever you need, whenever.',
    image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    kind: 'photo',
    icon: '⌘',
    title: 'Conference & Events',
    blurb: 'Flexible meeting and banquet halls.',
    image: 'https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  { kind: 'card', icon: '☂', title: 'Airport Shuttle', blurb: 'On request transfers, day or night.' },
  { kind: 'card', icon: '⛬', title: 'Secure Parking', blurb: 'On site, monitored, complimentary.' },
]

/** On mobile only the first tiles show until expanded; desktop always shows the full grid. */
const MOBILE_VISIBLE = 2

export default function AmenitiesSection() {
  const [expanded, setExpanded] = useState(false)

  const mobileHidden = (index: number, display: 'block' | 'flex') => {
    if (index < MOBILE_VISIBLE || expanded) return ''
    // Full literal class strings so Tailwind's scanner picks them up
    return display === 'flex' ? 'hidden min-[701px]:flex' : 'hidden min-[701px]:block'
  }

  return (
    <section id="amenities" className="mx-auto max-w-[1240px] px-6 py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto mb-13 max-w-[640px] text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-[34px] bg-gold-500" />
          <span className="text-xs tracking-[4px] text-gold-600">EVERYTHING YOU NEED</span>
          <span className="h-px w-[34px] bg-gold-500" />
        </div>
        <h2 className="font-display text-[clamp(30px,4.5vw,50px)] leading-[1.08] font-medium">
          Amenities &amp; Facilities
        </h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4">
        {amenities.map((amenity, index) =>
          amenity.kind === 'photo' ? (
            <div
              key={amenity.title}
              className={`relative h-[260px] overflow-hidden rounded-lg ${mobileHidden(index, 'block')}`}
            >
              <img src={amenity.image} alt={amenity.title} loading="lazy" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,21,38,0)_42%,rgba(12,21,38,0.9)_100%)]" />
              <div className="pointer-events-none absolute bottom-0 left-0 p-5 text-white">
                <span className="text-[22px] text-gold-200">{amenity.icon}</span>
                <div className="mt-1 font-display text-2xl font-semibold">{amenity.title}</div>
                <div className="text-[13px] font-light text-white/75">{amenity.blurb}</div>
              </div>
            </div>
          ) : (
            <div
              key={amenity.title}
              className={`flex h-[260px] flex-col justify-between rounded-lg bg-[linear-gradient(160deg,#1B2C4A,#0C1526)] p-6 text-white ${mobileHidden(index, 'flex')}`}
            >
              <span className="text-3xl text-gold-500">{amenity.icon}</span>
              <div>
                <div className="font-display text-2xl font-semibold">{amenity.title}</div>
                <div className="mt-0.5 text-[13px] font-light text-white/60">{amenity.blurb}</div>
              </div>
            </div>
          ),
        )}
      </div>

      <div className="mt-6 text-center min-[701px]:hidden">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="cursor-pointer rounded-sm border border-gold-600/50 px-6 py-3 text-xs tracking-[2px] text-gold-600"
        >
          {expanded ? 'SHOW LESS' : `SHOW ALL AMENITIES (${amenities.length})`}
        </button>
      </div>
    </section>
  )
}
