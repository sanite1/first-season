import { useRef } from 'react'

const photos = [
  {
    caption: 'Infinity Pool',
    image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=1100',
    wide: false,
  },
  {
    caption: 'Dining Room',
    image: 'https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&w=900',
    wide: false,
  },
  {
    caption: 'Pool Deck',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=900',
    wide: false,
  },
  {
    caption: 'Event Space',
    image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400',
    wide: true,
  },
  {
    caption: 'Bathroom Detail',
    image: 'https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=900',
    wide: false,
  },
  {
    caption: 'Exterior at Dusk',
    image: 'https://images.pexels.com/photos/594077/pexels-photo-594077.jpeg?auto=compress&cs=tinysrgb&w=900',
    wide: false,
  },
]

export default function GallerySection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const scrollBy = (dx: number) => trackRef.current?.scrollBy({ left: dx, behavior: 'smooth' })

  return (
    <section id="gallery" className="bg-navy-800 pt-[clamp(64px,9vw,110px)] pb-[clamp(50px,7vw,90px)]">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-px w-[34px] bg-gold-500" />
              <span className="text-xs tracking-[4px] text-gold-200">A LOOK INSIDE</span>
            </div>
            <h2 className="font-display text-[clamp(30px,4.5vw,50px)] leading-[1.05] font-medium text-white">
              Gallery
            </h2>
          </div>
          <div className="flex items-center gap-3.5">
            <p className="max-w-[34ch] text-sm font-light text-white/60">
              Drag to explore our spaces.
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Scroll gallery left"
                onClick={() => scrollBy(-420)}
                className="h-[42px] w-[42px] cursor-pointer rounded-full border border-gold-500/50 text-gold-500"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Scroll gallery right"
                onClick={() => scrollBy(420)}
                className="h-[42px] w-[42px] cursor-pointer rounded-full border border-gold-500/50 text-gold-500"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mx-6 flex max-w-[1292px] snap-x snap-mandatory gap-[18px] overflow-x-auto pt-1 pb-5 min-[1340px]:mx-auto"
      >
        {photos.map((photo) => (
          <div
            key={photo.caption}
            className={`relative h-[clamp(340px,46vw,520px)] shrink-0 snap-start overflow-hidden rounded-lg ${
              photo.wide ? 'w-[clamp(300px,40vw,500px)]' : 'w-[clamp(260px,32vw,400px)]'
            }`}
          >
            <img src={photo.image} alt={photo.caption} loading="lazy" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,21,38,0)_55%,rgba(12,21,38,0.85)_100%)]" />
            <div className="pointer-events-none absolute bottom-4 left-[18px] font-display text-xl text-white">
              {photo.caption}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
