/** Display-label helpers shared by the wizard, sidebar and confirmation pages. */

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return 'Not set'
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function datesLabel(checkIn: string, checkOut: string): string {
  if (!checkIn && !checkOut) return 'Select your dates'
  return `${formatShortDate(checkIn)} → ${formatShortDate(checkOut)}`
}

export function guestsLabel(adults: number, children: number): string {
  return (
    `${adults} adult${adults === 1 ? '' : 's'}` +
    (children > 0 ? `, ${children} child${children === 1 ? '' : 'ren'}` : '')
  )
}
