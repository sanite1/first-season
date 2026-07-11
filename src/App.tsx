import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { BookingProvider } from './features/booking/context/BookingContext'
import HomePage from './pages/HomePage'
import RoomsPage from './pages/RoomsPage'
import RoomDetailPage from './pages/RoomDetailPage'
import BookingPage from './pages/BookingPage'
import VerifyPaymentPage from './pages/VerifyPaymentPage'
import BookingConfirmedPage from './pages/BookingConfirmedPage'
import NotFoundPage from './pages/NotFoundPage'

/**
 * About / Amenities / Gallery / Contact live as sections on the home page
 * (anchor navigation), matching the approved design. BookingProvider sits
 * above the routes so the hero bar and room pages can pre-fill the wizard.
 */
export default function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:roomId" element={<RoomDetailPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/book/verify" element={<VerifyPaymentPage />} />
            <Route path="/book/confirmed" element={<BookingConfirmedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BookingProvider>
    </BrowserRouter>
  )
}
