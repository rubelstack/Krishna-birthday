import type { Temporal as TemporalNamespace } from 'temporal-polyfill';

declare global {
  // eslint-disable-next-line no-var
  var Temporal: typeof TemporalNamespace | undefined;
}

/**
 * Ensure the Temporal API is available (native in Chrome 144+/Edge 144+/Firefox 139+,
 * dynamically polyfilled via temporal-polyfill in Safari and older browsers).
 */
let temporalReadyPromise: Promise<void> | null = null;

export async function ensureTemporal(): Promise<void> {
  if (typeof globalThis.Temporal !== 'undefined') return;
  if (!temporalReadyPromise) {
    temporalReadyPromise = import('temporal-polyfill').then((mod) => {
      if (typeof globalThis.Temporal === 'undefined') {
        globalThis.Temporal = mod.Temporal;
      }
    });
  }
  await temporalReadyPromise;
}

export interface Feb23CountdownState {
  isBirthdayToday: boolean;
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedAccessible: string;
  isoDuration: string;
  targetDateDisplay: string;
}

export function computeFeb23Countdown(): Feb23CountdownState {
  const Temporal = globalThis.Temporal!;
  const tz = Temporal.Now.timeZoneId();
  const now = Temporal.Now.zonedDateTimeISO(tz);
  const today = now.toPlainDate();

  const feb23MonthDay = Temporal.PlainMonthDay.from({
    month: 2,
    day: 23,
    calendar: 'iso8601',
  });

  const isBirthdayToday = feb23MonthDay.equals(today.toPlainMonthDay());
  const thisYearFeb23 = feb23MonthDay.toPlainDate({ year: today.year });
  const targetYear =
    Temporal.PlainDate.compare(today, thisYearFeb23) < 0 ? today.year : today.year + 1;

  const targetPlainDate = feb23MonthDay.toPlainDate({ year: targetYear });
  const targetMidnight = targetPlainDate
    .toPlainDateTime(Temporal.PlainTime.from('00:00:00'))
    .toZonedDateTime(tz);

  const targetDateDisplay = targetPlainDate.toLocaleString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  if (isBirthdayToday) {
    return {
      isBirthdayToday: true,
      targetYear: today.year,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      formattedAccessible: 'Today is 23 February — Happy Birthday, Krishna!',
      isoDuration: 'PT0S',
      targetDateDisplay: today.toLocaleString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };
  }

  const remaining = now.until(targetMidnight, {
    largestUnit: 'day',
    smallestUnit: 'second',
  });

  const formattedAccessible =
    typeof remaining.toLocaleString === 'function'
      ? remaining.toLocaleString('en-US', { style: 'long' })
      : `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`;

  return {
    isBirthdayToday: false,
    targetYear,
    days: remaining.days,
    hours: remaining.hours,
    minutes: remaining.minutes,
    seconds: remaining.seconds,
    formattedAccessible,
    isoDuration: remaining.toString(),
    targetDateDisplay,
  };
}
