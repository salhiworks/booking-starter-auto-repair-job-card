import { useCallback, useMemo, useState } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { SiteValues } from './content';
import type { Resource } from './resource';
import { ordered, serviceFor } from './services';

/** One line a driver can pick, as the owner wrote it (Website → First screen). */
export interface Line {
  line: string;
  say: string;
  ask: string;
  answers: string[];
  words: string;
}

/**
 * The job card: which line is picked, what the visitor ticked or typed on it, and what that makes of it, a real
 * service and a note. One state for the whole page: the first screen fills it in, the empty bay shows it again.
 */
export interface JobCard {
  lines: Line[];
  picked: number;
  pick: (index: number) => void;
  line: Line | null;
  service: Service | null;
  ticked: readonly string[];
  tick: (answer: string) => void;
  own: string;
  setOwn: (text: string) => void;
  car: string;
  setCar: (text: string) => void;
  /** "It’s doing this: squealing when I brake. Every stop. Car: 2014 hatchback." */
  note: string;
  /** The visitor has done something to it (a plain Book then brings the note along). */
  touched: boolean;
}

const lower = (s: string) => (/^(I|I’|I'|[A-Z]{2})/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const stop = (s: string) => (/[.!?…]$/.test(s) ? s : `${s}.`);
const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

export function useJobCard(values: SiteValues, services: Resource<Service[]>): JobCard {
  const raw = values['hero.lines'];
  const lines = useMemo<Line[]>(
    () => raw.map((l) => ({ line: l.line, say: l.say, ask: l.ask, words: l.service, answers: l.answers.split('/').map(clean).filter(Boolean).slice(0, 3) })),
    [raw],
  );
  const [state, setState] = useState({ picked: 0, ticked: [] as string[], own: '', car: '', touched: false });
  const picked = Math.min(state.picked, Math.max(0, lines.length - 1));
  const line = lines[picked] ?? null;
  const list = services.status === 'ready' ? services.data : null;
  // A line whose service the owner has renamed or removed still books something: the first service of the list.
  const service = list && line ? (serviceFor(list, line.words) ?? ordered(list)[0] ?? null) : null;

  const pick = useCallback((index: number) => setState((s) => ({ ...s, picked: index, ticked: s.picked === index ? s.ticked : [], touched: true })), []);
  const tick = useCallback(
    (answer: string) => setState((s) => ({ ...s, touched: true, ticked: s.ticked.includes(answer) ? s.ticked.filter((a) => a !== answer) : [...s.ticked, answer] })),
    [],
  );
  const setOwn = useCallback((own: string) => setState((s) => ({ ...s, own, touched: true })), []);
  const setCar = useCallback((car: string) => setState((s) => ({ ...s, car, touched: true })), []);

  const what = line && !line.ask && clean(state.own) ? clean(state.own) : (line?.line ?? '');
  const ticked = line ? line.answers.filter((a) => state.ticked.includes(a)) : [];
  const note = [what && `It’s doing this: ${stop(lower(what))}`, ticked.length > 0 && stop(ticked.join(', ')), clean(state.car) && `Car: ${stop(clean(state.car))}`].filter(Boolean).join(' ');

  return { lines, picked, pick, line, service, ticked: state.ticked, tick, own: state.own, setOwn, car: state.car, setCar, note, touched: state.touched };
}
