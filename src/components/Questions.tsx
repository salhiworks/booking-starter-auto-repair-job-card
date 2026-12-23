import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The back of the job card: the small print, set large enough to read. */
export function Questions({ values }: { values: SiteValues }) {
  const items = values['questions.items'];
  if (items.length === 0) return null;
  return (
    <section id="questions" className="back" aria-labelledby="questions-title">
      <div className="back__sheet">
        <h2 id="questions-title">
          <Emphasis text={values['questions.title']} />
        </h2>
        <dl className="back__list">
          {items.map((q) => (
            <div key={q.question}>
              <dt>{q.question}</dt>
              <dd>{q.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
