import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { hotel } from '../../data/hotel'
import Header from './Header'
import Footer from './Footer'

const sectionTitles: Record<string, string> = {
  rooms: 'Rooms & Suites',
  book: 'Reserve your stay',
}

/** Shared page chrome: fixed header + routed page content + footer. */
export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const section = sectionTitles[pathname.split('/')[1] ?? '']
    document.title = section ? `${section} | ${hotel.fullName}` : hotel.fullName
  }, [pathname])

  // Scroll to the anchored section (e.g. /#amenities) or back to the top on navigation.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
