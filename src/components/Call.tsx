import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The phone call: what the shop says, and the three things a driver can say back. */
export function Call({ values }: { values: SiteValues }) {
  const photo = values['call.photo'];
  return (
    <section id="the-call" className="call" aria-labelledby="call-title">
      {photo && <Photo image={photo} className="call__photo" sizes="(max-width: 767px) 200vw, 100vw" />}
      <h2 id="call-title">
        <Emphasis text={values['call.title']} />
      </h2>
      {values['call.says'] && <p className="call__says">{values['call.says']}</p>}
      <dl className="call__answers">
        {values['call.answers'].map((a) => (
          <div key={a.answer}>
            <dt>{a.answer}</dt>
            <dd>{a.then}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
