import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

interface HeaderProps {
  values: SiteValues;
  business: Business | null;
  /** What the visitor has already put on the job card, or undefined. */
  note: string | undefined;
  onBook: StartBooking;
}

/** The black beam the car hangs from: name, sections, phone, Book. */
export function Header({ values, business, note, onBook }: HeaderProps) {
  const { open, setOpen } = useHeader();
  const logo = values['brand.logo'];
  const book = bookLink(onBook, null, note);
  const phone = business?.contact.phone;
  return (
    <header className={`beam${open ? ' is-open' : ''}`}>
      <a className="beam__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="beam__nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {phone && (
        <a className="beam__phone" href={telHref(phone)}>
          <span className="sr-only">Call the shop: </span>
          {phone}
        </a>
      )}
      <a
        className="beam__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        Book
      </a>
      <button type="button" className="beam__toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span aria-hidden="true" />
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {phone && (
          <a className="menu__phone" href={telHref(phone)}>
            Call {phone}
          </a>
        )}
      </nav>
    </header>
  );
}
