import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The labels follow the parts in the picture, left to right (site.css places them). The names are the trade's own. */
const PARTS = [
  { id: 'nuts', name: 'Lug nuts' },
  { id: 'wheel', name: 'Wheel and tire' },
  { id: 'caliper', name: 'Caliper' },
  { id: 'pads', name: 'Brake pads' },
  { id: 'rotor', name: 'Rotor' },
  { id: 'hub', name: 'Hub and bearing' },
] as const;

/** One corner of a car on the bench, in the order it comes off, each part with one line about it. */
export function Parts({ values }: { values: SiteValues }) {
  const photo = values['parts.photo'];
  return (
    <section id="parts" className="bench" aria-labelledby="parts-title">
      <div className="bench__title">
        <h2 id="parts-title">
          <Emphasis text={values['parts.title']} />
        </h2>
        {values['parts.note'] && <p>{values['parts.note']}</p>}
      </div>
      {/* Wider than a phone on purpose: the bench slides under your thumb, and can be reached with the keyboard. */}
      <div className="bench__slide" tabIndex={0} role="group" aria-label="The parts, left to right">
        <div className="bench__top">
          {photo && <Photo image={photo} className="bench__photo" sizes="(max-width: 899px) 1240px, 100vw" />}
          <dl className="bench__labels">
            {PARTS.map((p) => (
              <div className={`tagline tagline--${p.id}`} key={p.id}>
                <dt>{p.name}</dt>
                <dd>{values[`parts.${p.id}`]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
