import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  note: string | undefined;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The price wall: every service painted in black on the accent-coloured block wall. The whole line is the Book link. */
export function Services({ values, services, business, note, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="prices" className="wall" aria-labelledby="prices-title">
      <h2 id="prices-title">
        <Emphasis text={values['services.title']} />
      </h2>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the prices just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <ul role="list" className="wall__list">
          {ordered(services.data).map((s) => {
            const price = priceTerms(s, locale);
            return (
              <li key={s.id}>
                <a className="paint" href="#book" onClick={bookLink(onBook, s.id, note)}>
                  <span className="paint__name">{s.name}</span>
                  <span className="paint__what">{splitDescription(s.description).lead}</span>
                  <span className="paint__time">
                    <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                    <span className="sr-only">, {durationSpoken(s.durationMinutes)}, </span>
                  </span>
                  <span className="paint__price" data-kind={price.kind}>
                    {price.kind === 'from' ? (
                      <>
                        <small>from </small>
                        {price.amount}
                      </>
                    ) : (
                      priceLabel(s, locale)
                    )}
                  </span>
                  <span className="paint__book">Book</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
      {values['services.note'] && <p className="wall__note">{values['services.note']}</p>}
    </section>
  );
}
