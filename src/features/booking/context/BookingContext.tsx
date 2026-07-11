/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import type { BookingDraft, GuestDetails, PriceBreakdown, Room } from '../../../types'
import { calculateBreakdown } from '../../../lib/pricing'
import { getRoomById } from '../../../data/rooms'

const initialDraft: BookingDraft = {
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  // The design opens the wizard with the Deluxe room preselected
  room: getRoomById('deluxe') ?? null,
  extraIds: [],
  guestDetails: { fullName: '', email: '', phone: '', specialRequests: '' },
}

type BookingAction =
  | { type: 'SET_CHECK_IN'; value: string }
  | { type: 'SET_CHECK_OUT'; value: string }
  | { type: 'SET_ADULTS'; value: number }
  | { type: 'SET_CHILDREN'; value: number }
  | { type: 'SELECT_ROOM'; room: Room }
  | { type: 'TOGGLE_EXTRA'; extraId: string }
  | { type: 'SET_GUEST_FIELD'; field: keyof GuestDetails; value: string }
  | { type: 'RESET' }

function bookingReducer(draft: BookingDraft, action: BookingAction): BookingDraft {
  switch (action.type) {
    case 'SET_CHECK_IN':
      return { ...draft, checkIn: action.value }
    case 'SET_CHECK_OUT':
      return { ...draft, checkOut: action.value }
    case 'SET_ADULTS':
      return { ...draft, adults: action.value }
    case 'SET_CHILDREN':
      return { ...draft, children: action.value }
    case 'SELECT_ROOM':
      return { ...draft, room: action.room }
    case 'TOGGLE_EXTRA':
      return {
        ...draft,
        extraIds: draft.extraIds.includes(action.extraId)
          ? draft.extraIds.filter((id) => id !== action.extraId)
          : [...draft.extraIds, action.extraId],
      }
    case 'SET_GUEST_FIELD':
      return { ...draft, guestDetails: { ...draft.guestDetails, [action.field]: action.value } }
    case 'RESET':
      return initialDraft
  }
}

interface BookingContextValue {
  draft: BookingDraft
  breakdown: PriceBreakdown
  setCheckIn: (value: string) => void
  setCheckOut: (value: string) => void
  setAdults: (value: number) => void
  setChildren: (value: number) => void
  selectRoom: (room: Room) => void
  toggleExtra: (extraId: string) => void
  setGuestField: (field: keyof GuestDetails, value: string) => void
  reset: () => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, dispatch] = useReducer(bookingReducer, initialDraft)

  const value = useMemo<BookingContextValue>(
    () => ({
      draft,
      breakdown: calculateBreakdown(draft),
      setCheckIn: (value) => dispatch({ type: 'SET_CHECK_IN', value }),
      setCheckOut: (value) => dispatch({ type: 'SET_CHECK_OUT', value }),
      setAdults: (value) => dispatch({ type: 'SET_ADULTS', value }),
      setChildren: (value) => dispatch({ type: 'SET_CHILDREN', value }),
      selectRoom: (room) => dispatch({ type: 'SELECT_ROOM', room }),
      toggleExtra: (extraId) => dispatch({ type: 'TOGGLE_EXTRA', extraId }),
      setGuestField: (field, value) => dispatch({ type: 'SET_GUEST_FIELD', field, value }),
      reset: () => dispatch({ type: 'RESET' }),
    }),
    [draft],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used inside a <BookingProvider>')
  }
  return context
}
