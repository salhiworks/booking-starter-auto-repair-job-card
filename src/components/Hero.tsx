import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { JobCard as Card } from '../lib/useJobCard';
import { plainText } from '../lib/text';
import { JobCard } from './JobCard';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  card: Card;
  onBook: StartBooking;
}

/**
 * First screen: you stand under your own car. The question is written on the wall, the lines are a real radio
 * group (arrow keys move it), and the picked one runs as a strip of tape across the lift post to the job card.
 */
export function Hero({ values, services, business, card, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      {photo && <Photo image={photo} priority className="hero__photo" sizes="(max-width: 699px) 120vw, max(100vw, 169vh)" small={{ key: '/photos/bay-tall-1000.webp', media: '(min-width: 700px) and (max-width: 999px)', sizes: '110vw' }} />}
      <div className="hero__ask">
        <h1 id="hero-title">{plainText(values['hero.title'])}</h1>
        <div className="lines" role="radiogroup" aria-labelledby="hero-title">
          {card.lines.map((l, i) => (
            <label className="line" key={`${i}${l.line}`}>
              <input type="radio" name="doing" checked={i === card.picked} onChange={() => card.pick(i)} />
              <span className="line__text">{l.line}</span>
            </label>
          ))}
        </div>
        {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
      </div>
      <div className="hero__card">
        <JobCard card={card} business={business?.name ?? values['brand.wordmark']} locale={business?.locale ?? 'en-US'} cta={values['hero.cta']} loading={services.status === 'loading'} onBook={onBook} />
      </div>
    </section>
  );
}
