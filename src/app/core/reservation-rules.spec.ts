import { canCancel, checkDate, parseLocalDate, remainingSeats, slotsFor } from './reservation-rules';

// Wednesday 10 December 2026, 10:00 local time
const now = new Date(2026, 11, 10, 10, 0);

describe('reservation rules', () => {
  it('parses dates as local dates and rejects impossible ones', () => {
    expect(parseLocalDate('2026-12-24')?.getDate()).toBe(24);
    expect(parseLocalDate('2026-02-30')).toBeNull();
    expect(parseLocalDate('24.12.2026')).toBeNull();
  });

  it('is closed on Mondays', () => {
    expect(slotsFor('2026-12-14', now)).toEqual([]);
    expect(checkDate('2026-12-14', now)).toBe('closed');
  });

  it('offers lunch and dinner on weekdays and more slots at weekends', () => {
    const weekday = slotsFor('2026-12-16', now);
    const saturday = slotsFor('2026-12-19', now);
    expect(weekday).toContain('12:00');
    expect(weekday).not.toContain('15:00');
    expect(saturday).toContain('15:00');
    expect(saturday.length).toBeGreaterThan(weekday.length);
  });

  it('needs at least one hour lead time today', () => {
    const today = slotsFor('2026-12-10', new Date(2026, 11, 10, 11, 30));
    expect(today).not.toContain('12:00');
    expect(today).toContain('12:30');
  });

  it('rejects past dates and dates too far ahead', () => {
    expect(checkDate('2026-12-09', now)).toBe('past');
    expect(checkDate('2027-03-01', now)).toBe('tooFar');
    expect(checkDate('2026-12-16', now)).toBeNull();
  });

  it('computes remaining seats', () => {
    expect(remainingSeats(40, [{ guests: 6 }, { guests: 4 }])).toBe(30);
    expect(remainingSeats(4, [{ guests: 6 }])).toBe(0);
  });

  it('allows cancelling until two hours before', () => {
    expect(canCancel('2026-12-10', '12:30', now)).toBe(true);
    expect(canCancel('2026-12-10', '11:30', now)).toBe(false);
  });
});
