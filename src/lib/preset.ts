import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one car in one bay. The price is the price of the visit, never of a repair that
 * has not been looked at yet.
 */
export const sitePreset = {
  id: 'auto-repair',
  label: 'Auto Repair Shop',
  terminology: { customer: 'customer', customers: 'customers', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Third Bay Motors',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(614) 555-0138', address: '1190 Parsons Avenue, Columbus, OH' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 720,
    maxAdvanceDays: 45,
    autoConfirm: true,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '08:00', end: '17:00' },
    { weekday: 2, start: '08:00', end: '17:00' },
    { weekday: 3, start: '08:00', end: '17:00' },
    { weekday: 4, start: '08:00', end: '17:00' },
    { weekday: 5, start: '08:00', end: '17:00' },
    { weekday: 6, start: '08:00', end: '12:00' },
  ],
  services: [
    {
      name: 'Diagnostic Check',
      description: 'We drive it, plug it in, put it up and find out what’s wrong. You get the answer in plain words. Good for: a warning light, a noise, a shake',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Brake Inspection',
      description: 'Wheels off. We measure the pads and rotors, check the calipers and hoses, and show you what’s left. Good for: a squeal, a grind, a long pedal',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 4500,
      priceFrom: false,
    },
    {
      name: 'Oil & Filter Service',
      description: 'New oil, new filter, and a look around underneath while it’s up there. Good for: a car that’s just due',
      durationMinutes: 40,
      bufferAfterMinutes: 10,
      priceCents: 7900,
      priceFrom: false,
    },
    {
      name: 'Battery & Charging Check',
      description: 'We load-test the battery, measure the alternator and clean the terminals. Good for: slow starts and cold mornings',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 2500,
      priceFrom: false,
    },
    {
      name: 'Full Service',
      description: 'Oil, filters, plugs if they’re due, brakes, fluids, tires, and a road test at the end. Good for: once a year, or before a long drive',
      durationMinutes: 180,
      bufferAfterMinutes: 0,
      priceCents: 28900,
      priceFrom: true,
    },
    {
      name: 'Pre-Purchase Inspection',
      description: 'The used car you’re about to buy, up on our lift before you pay for it. You leave with a written list. Good for: buying from a stranger',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 16000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
