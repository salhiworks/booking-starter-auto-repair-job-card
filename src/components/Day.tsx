import type { CSSProperties } from 'react';
import { formatClockTime } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { useShopClock } from '../lib/useShopClock';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

const minutes = (time: string): number | null => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  return m ? +m[1] * 60 + +m[2] : null;
};
const clock = (at: number) => `${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`;

/**
 * A day in the bay on one post: the hours are marked down it to scale, so the gaps are as long as they really are.
 * While the shop is open a yellow mark shows the time there now.
 */
export function Day({ values, business, opening }: { values: SiteValues; business: Business | null; opening: OpeningInfo }) {
  const locale = business?.locale ?? 'en-US';
  const now = useShopClock(business?.timezone ?? null);
  const photo = values['day.photo'];
  const steps = values['day.steps'].flatMap((s) => {
    const at = minutes(s.time);
    return at === null ? [] : [{ ...s, at }];
  });
  if (steps.length === 0) return null;
  const from = Math.floor(Math.min(...steps.map((s) => s.at)) / 60) * 60;
  const to = Math.max(from + 60, Math.ceil(Math.max(...steps.map((s) => s.at)) / 60) * 60);
  const hours = Array.from({ length: (to - from) / 60 + 1 }, (_, i) => from + i * 60);
  const place = (at: number) => ({ '--at': (at - from) / 60 }) as CSSProperties;
  const showNow = opening.status?.open && now !== null && now >= from && now <= to;
  return (
    <section id="the-day" className="day-in" aria-labelledby="day-title">
      {photo && <Photo image={photo} className="day-in__photo" sizes="(max-width: 767px) 100vw, 44vw" />}
      <div className="day-in__side">
        <h2 id="day-title">
          <Emphasis text={values['day.title']} />
        </h2>
        <div className="post" style={{ '--hours': (to - from) / 60 } as CSSProperties}>
          <div className="post__steel" aria-hidden="true">
            {hours.map((h) => (
              <span className="post__hour" key={h} style={place(h)}>
                {formatClockTime(clock(h), locale).replace(/:00/, '').replace(/\s?[AP]M/i, '')}
              </span>
            ))}
            {showNow && <span className="post__now" style={place(now)} />}
          </div>
          <ol role="list" className="post__steps">
            {steps.map((s, i) => (
              <li key={s.time + s.title} style={{ ...place(s.at), '--gap': i ? (s.at - steps[i - 1].at) / 60 : 0 } as CSSProperties}>
                <h3>{s.title}</h3>
                <p>
                  <span className="post__time">{formatClockTime(clock(s.at), locale)}</span> {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
        {values['day.note'] && (
          <p className="day-in__note">
            {values['day.note']}
            {showNow && ` It’s ${formatClockTime(clock(now), locale)} at the shop now.`}
          </p>
        )}
      </div>
    </section>
  );
}
