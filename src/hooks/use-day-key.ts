import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { dayKey } from '@/lib/day-keys';

/**
 * Today's local day key, kept true while the screen stays open: it changes at the student's own
 * midnight and when the app comes back to the front. Tab screens stay mounted for days, so a day
 * read once at mount would still say "opens tomorrow" the next morning.
 */
export function useDayKey(): string {
  const [day, setDay] = useState(() => dayKey());

  useEffect(() => {
    const check = () => setDay(dayKey());
    const midnight = new Date();
    midnight.setHours(24, 0, 1, 0);
    const timer = setTimeout(check, midnight.getTime() - Date.now());
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') check();
    });
    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, [day]);

  return day;
}
