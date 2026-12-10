/**
 * Business rules for reservations, kept free of Angular so they are easy to test
 * and can be mirrored one-to-one in the database function.
 */

export const MAX_GUESTS = 8;
export const MAX_DAYS_AHEAD = 60;
export const MIN_LEAD_MINUTES = 60;

const LUNCH = ['12:00', '12:30', '13:00', '13:30'];
const DINNER = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];
const AFTERNOON = ['14:00', '14:30', '15:00', '17:00', '17:30'];

/** Parse YYYY-MM-DD as a local date (new Date('2026-01-01') would be UTC). */
export function parseLocalDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getMonth() === Number(m[2]) - 1 ? d : null;
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Bookable time slots for a date: closed on Mondays, longer hours at weekends. */
export function slotsFor(date: string, now = new Date()): string[] {
  const day = parseLocalDate(date);
  if (!day) return [];
  const weekday = day.getDay();
  if (weekday === 1) return [];
  const slots = weekday === 0 || weekday === 6 ? [...LUNCH, ...AFTERNOON, ...DINNER] : [...LUNCH, ...DINNER];

  return slots.filter((slot) => {
    const [h, m] = slot.split(':').map(Number);
    const start = new Date(day);
    start.setHours(h, m, 0, 0);
    return start.getTime() - now.getTime() >= MIN_LEAD_MINUTES * 60_000;
  });
}

export type DateProblem = 'invalid' | 'past' | 'tooFar' | 'closed';

export function checkDate(date: string, now = new Date()): DateProblem | null {
  const day = parseLocalDate(date);
  if (!day) return 'invalid';
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (day < today) return 'past';
  const limit = new Date(today);
  limit.setDate(limit.getDate() + MAX_DAYS_AHEAD);
  if (day > limit) return 'tooFar';
  if (slotsFor(date, now).length === 0) return 'closed';
  return null;
}

export const DATE_MESSAGES: Record<DateProblem, string> = {
  invalid: 'Bitte ein gültiges Datum wählen.',
  past: 'Das Datum liegt in der Vergangenheit.',
  tooFar: `Reservierungen sind höchstens ${MAX_DAYS_AHEAD} Tage im Voraus möglich.`,
  closed: 'An diesem Tag ist geschlossen oder es gibt keine freien Zeiten mehr.',
};

/** Remaining seats for a slot, given the reservations that already exist. */
export function remainingSeats(capacity: number, booked: { guests: number }[]): number {
  return Math.max(0, capacity - booked.reduce((sum, r) => sum + r.guests, 0));
}

/** Reservations can be cancelled until two hours before the start. */
export function canCancel(date: string, time: string, now = new Date()): boolean {
  const day = parseLocalDate(date);
  if (!day) return false;
  const [h, m] = time.split(':').map(Number);
  day.setHours(h, m, 0, 0);
  return day.getTime() - now.getTime() >= 2 * 60 * 60_000;
}
