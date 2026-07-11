import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="animate-fade mx-auto max-w-[1080px] px-6 pt-44 pb-28 text-center">
      <div className="mb-4 text-xs tracking-[4px] text-gold-600">404</div>
      <h1 className="font-display text-[clamp(32px,5vw,48px)] font-medium text-navy-800">
        Page not found
      </h1>
      <Link to="/" className="mt-6 inline-block text-[13px] tracking-[1.5px] text-gold-600">
        ← BACK TO HOME
      </Link>
    </section>
  )
}
