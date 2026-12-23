/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the shop',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the mechanic',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the shop',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'local time at the shop',
  /** One booking, singular and plural, and with its article. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'The job', title: 'Choose the job' },
    time: { label: 'Day & time', title: 'Choose a day and a time' },
    details: { label: 'Your details', title: 'Who’s bringing it in?' },
  },

  /** The booking summary. */
  lengthLabel: 'In the bay',
  priceLabel: 'Price of the visit',
  /** Said under a price that is not free. */
  payNote: 'Paid at the shop, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. You hear the final one before we begin',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'We call this number with a price before we do anything extra.',
  notesLabel: 'What it’s doing, and what it is',
  notesHint: 'Year, make and model help us have the right parts near. Leave out card details.',

  /** Buttons. */
  confirmButton: 'Confirm my visit',
  requestButton: 'Send my request',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we check the bay',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the owner',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/purchase/i.test(serviceName)) return 'Ask the seller first: they need to be happy for the car to go up on a lift. Bring the keys and any paperwork they have.';
  return 'Bring the key, and the wheel lock key if your car has one. It’s often in the glove box or with the spare.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'rows',
};
