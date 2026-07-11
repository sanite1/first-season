import type { Extra } from '../types'

/** Optional add-ons ("Enhance your stay"). Pricing from the approved design. */
export const extras: Extra[] = [
  { id: 'breakfast', name: 'Breakfast buffet', price: 8000, pricingUnit: 'per-night' },
  { id: 'airport-pickup', name: 'Airport pickup', price: 15000, pricingUnit: 'per-stay' },
  { id: 'spa', name: 'Spa & wellness pass', price: 20000, pricingUnit: 'per-stay' },
  { id: 'late-checkout', name: 'Late checkout (2pm)', price: 10000, pricingUnit: 'per-stay' },
]

export function getExtraById(id: string): Extra | undefined {
  return extras.find((extra) => extra.id === id)
}
