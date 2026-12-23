/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#prices', label: 'Prices' },
  { href: '#the-day', label: 'The day' },
  { href: '#parts', label: 'The parts' },
  { href: '#the-call', label: 'The call' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Find us' },
];
