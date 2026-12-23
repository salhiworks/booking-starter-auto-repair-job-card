import { useEffect, useState } from 'react';

const read = (timezone: string): number => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const of = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return of('hour') * 60 + of('minute');
};

/** Minutes since midnight where the business is, or null until its time zone is known. Checked once a minute. */
export function useShopClock(timezone: string | null): number | null {
  const [now, setNow] = useState<{ timezone: string; at: number } | null>(null);
  useEffect(() => {
    if (!timezone) return;
    const update = () => setNow({ timezone, at: read(timezone) });
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [timezone]);
  return now && now.timezone === timezone ? now.at : null;
}
