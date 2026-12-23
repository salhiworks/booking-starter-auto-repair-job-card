import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel } from '../lib/services';
import type { JobCard } from '../lib/useJobCard';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  card: JobCard;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The empty bay: between the two posts, where the car goes, stands the same job card the visitor filled in at the
 * top of the page, with the next free time for that job. While online booking is off, <BookingFallback> takes its place.
 */
export function Book({ values, business, services, card, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const { service, line } = card;
  const next = useNextTime(b, ready ? service : null);
  const last = b ? lastStep(b.policies.autoConfirm) : null;
  const photo = values['book.photo'];
  return (
    <section id="book" className="clear" aria-labelledby="book-title">
      {photo && <Photo image={photo} className="clear__photo" sizes="(max-width: 767px) 190vw, 100vw" />}
      <h2 id="book-title">
        <Emphasis text={values['book.title']} />
      </h2>
      {ready && service && b ? (
        <div className="slip">
          <dl className="slip__cells">
            <div className="slip__doing">
              <dt>It’s doing this</dt>
              <dd>
                {line?.line} <a href="#top">Change it</a>
              </dd>
            </div>
            <div className="slip__job">
              <dt>Book it in for</dt>
              <dd>{service.name}</dd>
            </div>
            <div>
              <dt>In the bay</dt>
              <dd>
                <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
              </dd>
            </div>
            <div>
              <dt>Price of the visit</dt>
              <dd>{priceLabel(service, b.locale)}</dd>
            </div>
            <div className="slip__next">
              <dt>Next free</dt>
              <dd>{next ? `${formatDate(next.date, b.locale, { weekday: 'short', month: 'short', day: 'numeric' })}, ${formatClockTime(next.slot.time, b.locale)}` : 'See the calendar'}</dd>
            </div>
          </dl>
          <a className="slip__book" href="#book" onClick={bookLink(onBook, service.id, card.note)}>
            {values['hero.cta']}
            <span className="sr-only">: {service.name}</span>
          </a>
          {last && <p className="slip__last">{last.text}</p>}
        </div>
      ) : (
        <div className="slip slip--off">
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        </div>
      )}
    </section>
  );
}
