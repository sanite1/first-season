# First Season Hotel & Suites: Frontend

Guest-facing site for the Phase 1 prototype: marketing pages plus a working
booking flow with real Paystack payments. Screens follow the approved design
("First Season Hotel.dc.html" from the designs zip); rooms and rates come
from the hotel's own rate card.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

`/api` requests are proxied to the backend at `http://localhost:4000`
(see `vite.config.ts`), so start `hotel-backend` alongside.

## The booking flow

Wizard order: **choose room → your stay → guest details → payment.**

- The booking draft lives in `features/booking/context/BookingContext.tsx`,
  so every entry point pre-fills the wizard: the hero availability bar
  carries dates and guests in, while room cards, the rooms page and the room
  detail page carry the chosen room and skip straight to the stay step.
- Each step validates before advancing (`features/booking/validation.ts`):
  real dates of at least one night, a room that fits the party, and sane
  guest details.
- Dates everywhere use the custom branded calendar
  (`components/ui/DateRangePicker.tsx`): one popover for both fields, where
  picking check-in rolls straight into picking check-out.

**Payments:** PAY & CONFIRM redirects the guest to Paystack's hosted
checkout (card, bank transfer, USSD). Paystack sends them back to
`/book/verify`, which asks the backend to confirm the money actually landed
before showing `/book/confirmed`. When the backend has no Paystack keys (or
is down entirely) the wizard degrades gracefully and books without payment,
so a demo never breaks. Confirmed bookings also trigger a branded
confirmation email when the backend has SMTP configured.

## Structure

```
src/
├── assets/images/        # logo (photos are stock URLs until final photography)
├── components/
│   ├── home/             # Hero, About, RoomsTeaser, Amenities, Gallery, Contact
│   ├── layout/           # Header (fixed nav), Footer, Layout (anchor scrolling, titles)
│   └── ui/               # DateRangePicker (branded calendar popover)
├── data/                 # hotel profile + contact details, rooms, add-ons
├── features/
│   └── booking/
│       ├── components/   # BookingShell, StepsBar, RoomStep, StayStep,
│       │                 # DetailsStep, PaymentStep, ConfirmationStep, SummarySidebar
│       ├── context/      # BookingContext (the shared booking draft)
│       ├── labels.ts     # date/guest display helpers
│       └── validation.ts # per-step validation rules
├── lib/                  # api client, formatting, pricing
├── pages/                # Home, Rooms, RoomDetail, Booking, VerifyPayment,
│                         # BookingConfirmed, NotFound
├── types/                # shared domain types (mirrored in the backend)
├── App.tsx               # routes
└── index.css             # Tailwind theme tokens, animations, utilities
```

## Routes

| Path              | Page                                                            |
| ----------------- | --------------------------------------------------------------- |
| `/`               | Home (About/Amenities/Gallery/Contact are `/#anchor` sections)  |
| `/rooms`          | Room catalogue                                                  |
| `/rooms/:roomId`  | Room detail with sticky reserve card                            |
| `/book`           | Booking wizard (room → stay → details → payment)                |
| `/book/verify`    | Post-payment verification (Paystack redirects here)             |
| `/book/confirmed` | Booking confirmation with reference                             |

## Brand

- Navy `#14213A` (primary) / `#0C1526` (deep) · Gold `#C6A15B` family ·
  Cream `#FBF8F2` · Sand `#F2EADB`, defined as Tailwind tokens in
  `src/index.css` (`navy-*`, `gold-*`, `cream-*`, `sand`).
- Headings: Cormorant Garamond · Body: Jost · Gold gradient via `.btn-gold`.
- Entrance animations (hero rise/zoom, page fades) respect
  `prefers-reduced-motion`.

## Responsive behaviour worth knowing

- Rooms teaser and gallery are horizontal snap carousels on mobile, inset
  from the screen edges; the rooms teaser returns to a 4-column grid from
  700px up.
- The amenities grid shows two tiles on mobile with a SHOW ALL toggle;
  desktop always shows the full grid.
- The hero availability bar stacks (dates side by side, guests and the
  button full width) below 640px.

## Outstanding content

Swap remaining stock photos for the hotel's photography, and confirm the
reservations email address in `src/data/hotel.ts`.
