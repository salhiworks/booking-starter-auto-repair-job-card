import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The foot of the key board. */
export function Footer({ values, business, note, onBook }: { values: SiteValues; business: Business | null; note: string | undefined; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="foot">
      {values['footer.tagline'] && <p className="foot__line">{values['footer.tagline']}</p>}
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook, null, note)}>
              Book
            </a>
          </li>
        </ul>
      </nav>
      <div className="foot__small">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
