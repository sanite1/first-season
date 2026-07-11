const IMG_SUITE =
  'https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=1100'
const IMG_LOBBY =
  'https://images.pexels.com/photos/3771110/pexels-photo-3771110.jpeg?auto=compress&cs=tinysrgb&w=800'

const stats = [
  { value: '60+', label: 'ROOMS & SUITES' },
  { value: '4', label: 'ROOM CATEGORIES' },
  { value: '24/7', label: 'CONCIERGE' },
]

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-[1240px] px-6 py-[clamp(64px,9vw,120px)]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-center gap-[clamp(32px,5vw,72px)]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gold-500" />
            <span className="text-xs tracking-[4px] text-gold-600">OUR STORY</span>
          </div>
          <h2 className="font-display text-[clamp(30px,4.5vw,50px)] leading-[1.08] font-medium">
            A fresh season of hospitality in the heart of the city.
          </h2>
          <p className="mt-5 max-w-[56ch] font-light text-navy-500">
            First Season Hotel &amp; Suites is a newly opened retreat built around a simple idea:
            a great stay is made of small, thoughtful moments. From the quiet of our suites
            to the warmth of the front desk, everything is designed to make you feel at home the
            moment you arrive.
          </p>
          <p className="mt-4 max-w-[56ch] font-light text-navy-500">
            Whether you're here for business, a weekend away, or a long awaited celebration, our
            team is ready to make it effortless.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-[40px] leading-none text-navy-800">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs tracking-[2px] text-navy-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[440px]">
          <div className="absolute top-0 right-0 h-[70%] w-[76%] overflow-hidden rounded-md shadow-[0_26px_50px_rgba(20,33,58,0.18)]">
            <img src={IMG_SUITE} alt="Suite interior" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 h-[52%] w-[52%] overflow-hidden rounded-md border-8 border-cream-50 shadow-[0_20px_44px_rgba(20,33,58,0.22)]">
            <img src={IMG_LOBBY} alt="Lobby detail" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
