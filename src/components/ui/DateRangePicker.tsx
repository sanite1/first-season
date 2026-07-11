import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Branded check-in / check-out range picker used everywhere dates are chosen.
 * One calendar popover serves both fields: picking check-in rolls straight
 * into picking check-out; picking a date on/before the current check-in
 * restarts the range from that date.
 */

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const CAL_WIDTH = 312
const CAL_HEIGHT = 400

function toIso(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function todayIso(): string {
  return toIso(new Date())
}

function fieldLabel(iso: string): string {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

interface MonthCursor {
  year: number
  month: number // 0-based
}

function cursorFor(iso: string): MonthCursor {
  const date = iso ? new Date(`${iso}T00:00:00`) : new Date()
  return { year: date.getFullYear(), month: date.getMonth() }
}

function shiftCursor(cursor: MonthCursor, delta: number): MonthCursor {
  const date = new Date(cursor.year, cursor.month + delta, 1)
  return { year: date.getFullYear(), month: date.getMonth() }
}

interface DateRangePickerProps {
  checkIn: string
  checkOut: string
  onCheckInChange: (value: string) => void
  onCheckOutChange: (value: string) => void
  /** Field styling for light (cream/white) or dark (navy card) surroundings */
  variant?: 'light' | 'dark'
  /** Wrapper class; pass 'contents' to let the two fields join the parent layout */
  className?: string
  /** Class for each field block (label + button) */
  fieldClassName?: string
}

export default function DateRangePicker({
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
  variant = 'light',
  className = 'contents',
  fieldClassName = 'flex flex-col gap-1.5',
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false)
  const [selecting, setSelecting] = useState<'start' | 'end'>('start')
  const [cursor, setCursor] = useState<MonthCursor>(() => cursorFor(checkIn))
  const [position, setPosition] = useState({ top: 0, left: 0 })

  const checkInButtonRef = useRef<HTMLButtonElement>(null)
  const checkOutButtonRef = useRef<HTMLButtonElement>(null)
  const anchorRef = useRef<HTMLButtonElement | null>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const today = todayIso()

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    const rect = anchor.getBoundingClientRect()
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - CAL_WIDTH - 8)
    let top = rect.bottom + 8
    if (top + CAL_HEIGHT > window.innerHeight && rect.top - CAL_HEIGHT - 8 > 0) {
      top = rect.top - CAL_HEIGHT - 8
    }
    setPosition({ top, left })
  }, [])

  const openFor = (mode: 'start' | 'end', anchor: HTMLButtonElement | null) => {
    anchorRef.current = anchor
    setSelecting(mode === 'end' && !checkIn ? 'start' : mode)
    setCursor(cursorFor(mode === 'end' ? checkOut || checkIn : checkIn))
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    updatePosition()

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node
      if (
        popoverRef.current?.contains(target) ||
        checkInButtonRef.current?.contains(target) ||
        checkOutButtonRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [open, updatePosition])

  const pickDate = (iso: string) => {
    if (selecting === 'start' || iso <= checkIn || !checkIn) {
      onCheckInChange(iso)
      if (checkOut && checkOut <= iso) onCheckOutChange('')
      setSelecting('end')
      return
    }
    onCheckOutChange(iso)
    setOpen(false)
  }

  const clearDates = () => {
    onCheckInChange('')
    onCheckOutChange('')
    setSelecting('start')
  }

  const nights =
    checkIn && checkOut
      ? Math.round(
          (Date.parse(`${checkOut}T00:00:00`) - Date.parse(`${checkIn}T00:00:00`)) / 86400000,
        )
      : 0

  // --- calendar grid for the cursor month ---
  const firstOfMonth = new Date(cursor.year, cursor.month, 1)
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate()
  const leadingBlanks = firstOfMonth.getDay()
  const monthTitle = firstOfMonth.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })
  const prevDisabled = cursor.year === new Date().getFullYear() && cursor.month <= new Date().getMonth()

  const labelClass =
    variant === 'dark'
      ? 'text-[11px] tracking-[2px] text-white/60'
      : 'text-[11px] tracking-[2px] text-navy-400'
  const buttonClass =
    variant === 'dark'
      ? 'rounded-sm border border-white/20 bg-white/10 p-3 text-left text-sm text-white'
      : 'rounded-sm border border-navy-800/20 bg-white p-3 text-left text-sm text-navy-800'
  const placeholderClass = variant === 'dark' ? 'text-white/40' : 'text-navy-300'

  const dayButtonClass = (iso: string): string => {
    const base =
      'flex h-9 w-9 items-center justify-center rounded-full text-sm transition-colors'
    if (iso < today) return `${base} cursor-default text-navy-300`
    if (iso === checkIn || iso === checkOut) {
      return `${base} btn-gold cursor-pointer font-semibold text-navy-900`
    }
    if (checkIn && checkOut && iso > checkIn && iso < checkOut) {
      return `${base} cursor-pointer bg-cream-100 text-navy-800 hover:bg-sand`
    }
    const todayRing = iso === today ? ' border border-gold-500/60' : ''
    return `${base} cursor-pointer text-navy-800 hover:bg-sand${todayRing}`
  }

  return (
    <div className={className}>
      <div className={fieldClassName}>
        <span className={labelClass}>CHECK IN</span>
        <button
          ref={checkInButtonRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open && selecting === 'start'}
          onClick={() => openFor('start', checkInButtonRef.current)}
          className={buttonClass}
        >
          {checkIn ? fieldLabel(checkIn) : <span className={placeholderClass}>Add date</span>}
        </button>
      </div>

      <div className={fieldClassName}>
        <span className={labelClass}>CHECK OUT</span>
        <button
          ref={checkOutButtonRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open && selecting === 'end'}
          onClick={() => openFor('end', checkOutButtonRef.current)}
          className={buttonClass}
        >
          {checkOut ? fieldLabel(checkOut) : <span className={placeholderClass}>Add date</span>}
        </button>
      </div>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Choose your dates"
            style={{ top: position.top, left: position.left, width: CAL_WIDTH }}
            className="fixed z-[80] rounded-lg border border-navy-800/10 bg-cream-50 p-4 shadow-[0_24px_60px_rgba(20,33,58,0.3)]"
          >
            <div className="mb-1 text-[11px] tracking-[2px] text-gold-600">
              {selecting === 'start' ? 'SELECT CHECK-IN' : 'SELECT CHECK-OUT'}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                disabled={prevDisabled}
                onClick={() => setCursor((c) => shiftCursor(c, -1))}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold-500/50 text-gold-600 disabled:cursor-default disabled:opacity-30"
              >
                ←
              </button>
              <div className="font-display text-lg font-semibold text-navy-800">{monthTitle}</div>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setCursor((c) => shiftCursor(c, 1))}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold-500/50 text-gold-600"
              >
                →
              </button>
            </div>

            <div className="mt-3 grid grid-cols-7 place-items-center gap-y-1">
              {WEEKDAYS.map((day) => (
                <div key={day} className="text-[11px] tracking-wider text-navy-400">
                  {day}
                </div>
              ))}
              {Array.from({ length: leadingBlanks }, (_, i) => (
                <div key={`blank-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const iso = toIso(new Date(cursor.year, cursor.month, i + 1))
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={iso < today}
                    aria-label={fieldLabel(iso)}
                    onClick={() => pickDate(iso)}
                    className={dayButtonClass(iso)}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-navy-800/10 pt-3">
              <span className="text-sm font-light text-navy-500">
                {nights > 0
                  ? `${nights} night${nights === 1 ? '' : 's'}`
                  : checkIn
                    ? 'Now choose check-out'
                    : 'Choose check-in'}
              </span>
              <button
                type="button"
                onClick={clearDates}
                className="cursor-pointer text-xs tracking-wider text-gold-600 hover:text-gold-500"
              >
                CLEAR
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
