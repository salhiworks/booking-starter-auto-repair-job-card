import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { JobCard as Card } from '../lib/useJobCard';
import { durationLabel, durationSpoken, priceLabel } from '../lib/services';
import { useMedia } from '../lib/useMedia';

interface JobCardProps {
  card: Card;
  business: string;
  locale: string;
  cta: string;
  loading: boolean;
  onBook: StartBooking;
}

/**
 * The signature: the job card on the lift post. The line picked on the left is stamped on it with the service it
 * needs, the minutes and the price (all three from the engine). The visitor ticks when it happens and writes which
 * car, and Book carries all of it into the booking note.
 * On phones the card comes apart like a real one: the slip with the job, the price and Book first, the rest under it.
 */
export function JobCard({ card, business, locale, cta, loading, onBook }: JobCardProps) {
  const stacked = useMedia('(max-width: 699px)');
  const { line, service, picked } = card;

  const says = (
    <div className="jc__cell jc__says">
      <p className="jc__label">It’s doing this</p>
      <p className="jc__typed" key={`t${picked}`}>
        {line?.line}
      </p>
      {line?.say && <p className="jc__say">{line.say}</p>}
    </div>
  );

  const ask = line?.ask ? (
    <fieldset className="jc__cell jc__reason">
      <legend className="jc__label">{line.ask}</legend>
      <div className="jc__ticks">
        {line.answers.map((a) => (
          <label className="jc__tick" key={a}>
            <input type="checkbox" checked={card.ticked.includes(a)} onChange={() => card.tick(a)} />
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <rect x="1" y="3" width="16" height="16" />
              <path d="M4 11.5 8.2 16 18.5 1.5" />
            </svg>
            <span>{a}</span>
          </label>
        ))}
      </div>
    </fieldset>
  ) : (
    <label className="jc__cell jc__write jc__reason">
      <span className="jc__label">In your words</span>
      <input type="text" value={card.own} maxLength={90} placeholder="It clunks over bumps" onChange={(e) => card.setOwn(e.target.value)} autoComplete="off" />
    </label>
  );

  const car = (
    <label className="jc__cell jc__write">
      <span className="jc__label">The car</span>
      <input type="text" value={card.car} maxLength={60} placeholder="Year, make and model" onChange={(e) => card.setCar(e.target.value)} autoComplete="off" />
    </label>
  );

  const job = (
    <div className="jc__job">
      <div className="jc__cell jc__name-cell">
        <p className="jc__label">Book it in for</p>
        {service ? (
          <p className="jc__name" key={`n${service.id}`}>
            {service.name}
          </p>
        ) : (
          <p className="jc__name">{loading ? <span className="skeleton skeleton--name" /> : 'A look at it'}</p>
        )}
      </div>
      {(service || loading) && (
        <dl className="jc__figures">
          <div className="jc__cell">
            <dt className="jc__label">In the bay</dt>
            <dd key={`d${service?.id}`}>
              {service ? (
                <>
                  <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
                </>
              ) : (
                '–'
              )}
            </dd>
          </div>
          <div className="jc__cell">
            <dt className="jc__label">Price of the visit</dt>
            <dd key={`p${service?.id}`}>{service ? priceLabel(service, locale) : '–'}</dd>
          </div>
        </dl>
      )}
      <a className="jc__book" href="#book" onClick={bookLink(onBook, service?.id, card.note)}>
        {cta}
        {service && <span className="sr-only">: {service.name}</span>}
        <svg viewBox="0 0 34 16" width="34" height="16" aria-hidden="true" focusable="false">
          <path d="M0 8h31M24 1l7 7-7 7" />
        </svg>
      </a>
    </div>
  );

  const status = card.touched && line && service ? `Job card: ${line.line}. ${service.name}, ${durationSpoken(service.durationMinutes)}, ${priceLabel(service, locale)}.` : '';
  const head = (
    <p className="jc__head">
      <strong>Job card</strong>
      <span>{business}</span>
    </p>
  );

  return (
    <div className="jc" role="group" aria-label="Job card">
      {stacked && <div className="jc__sheet jc__slip">{job}</div>}
      <div className="jc__card">
        <span className="jc__copy" aria-hidden="true" />
        <img className="jc__clip" src="/photos/clip-360.webp" alt="" width="360" height="305" decoding="async" />
        <div className="jc__sheet">
          {head}
          {says}
          {ask}
          {car}
          {!stacked && job}
        </div>
      </div>
      <p className="sr-only" role="status">
        {status}
      </p>
    </div>
  );
}
