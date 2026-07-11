import type { Room } from '../types'

/**
 * Room inventory: the hotel's confirmed room types and rates (from their
 * in-house rate card, 2026-07). Descriptions/sizes are working copy to
 * confirm with the hotel; images are stock until real photography arrives.
 */
export const rooms: Room[] = [
  {
    id: 'standard',
    type: 'standard',
    name: 'Standard Room',
    short: 'Warm, considered comfort for the solo traveller or a short stay.',
    description:
      'A calm, well appointed room with everything you need for a restful night. Soft linens, blackout drapes and a quiet corner to work or unwind. The essentials, done properly.',
    pricePerNight: 50000,
    maxGuests: 2,
    size: '22 m²',
    beds: '1 Queen',
    capacityLabel: '2 guests',
    tags: ['Free WiFi', 'Smart TV', 'Work desk'],
    features: [
      'Free high speed WiFi',
      '43" smart TV',
      'Individual A/C',
      'En suite bathroom',
      'Work desk',
      'Daily housekeeping',
      'Tea & coffee station',
      'Complimentary water',
    ],
    image:
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  {
    id: 'deluxe',
    type: 'deluxe',
    name: 'Deluxe Room',
    short: 'More space and more light, a refined base for business or leisure.',
    description:
      'Our most popular room. A generous king bed, a lounge chair by the window and upgraded finishes throughout make the Deluxe an easy home away from home.',
    pricePerNight: 55000,
    maxGuests: 2,
    size: '30 m²',
    beds: '1 King',
    capacityLabel: '2 guests',
    tags: ['King bed', 'Rain shower', 'Mini-bar'],
    features: [
      'Free high speed WiFi',
      '50" smart TV',
      'Individual A/C',
      'Rain shower',
      'Lounge seating',
      'Minibar',
      'Safe',
      'Twice daily housekeeping',
    ],
    image:
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  {
    id: 'studio',
    type: 'studio',
    name: 'Studio Room',
    short: 'An open-plan stay with its own kitchenette, ideal for longer visits.',
    description:
      'A generous open-plan room that lives like a small apartment: a king bed, a proper lounge corner and a neat kitchenette for coffee, breakfasts and late night snacks. The pick for guests who stay a little longer.',
    pricePerNight: 60000,
    maxGuests: 2,
    size: '38 m²',
    beds: '1 King',
    capacityLabel: '2 guests',
    tags: ['Kitchenette', 'Lounge corner', 'King bed'],
    features: [
      'Free high speed WiFi',
      '50" smart TV',
      'Individual A/C',
      'Kitchenette with fridge',
      'Dining nook',
      'Lounge seating',
      'Rain shower',
      'Daily housekeeping',
    ],
    image:
      'https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
  {
    id: 'apartment',
    type: 'apartment',
    name: 'Apartment',
    short: 'A full apartment with a separate living room, kitchen and space for the family.',
    description:
      'The top of the house at First Season. A separate living and dining room, a full kitchen and a plush king bedroom with a sofa bed for extra guests. Everything you need to settle in, whether for a weekend or a month.',
    pricePerNight: 95000,
    maxGuests: 4,
    size: '65 m²',
    beds: '1 King + sofa bed',
    capacityLabel: '4 guests',
    tags: ['Full kitchen', 'Living room', 'Family friendly'],
    features: [
      'Free high speed WiFi',
      'Separate living & dining room',
      'Full kitchen',
      '55" smart TV',
      'King bedroom + sofa bed',
      'Individual A/C',
      'Washing machine',
      'Daily housekeeping',
    ],
    image:
      'https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
]

export function getRoomById(id: string): Room | undefined {
  return rooms.find((room) => room.id === id)
}
