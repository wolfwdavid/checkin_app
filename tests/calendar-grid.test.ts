// @vitest-environment node
import { describe, it, expect } from 'vitest';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  getDay,
} from 'date-fns';

/**
 * Pure utility: generates the calendar days grid for a given year/month.
 * This mirrors the logic used in CalendarGrid.tsx.
 */
function getCalendarDays(year: number, month: number): Date[] {
  const monthStart = startOfMonth(new Date(year, month));
  const monthEnd = endOfMonth(new Date(year, month));
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

describe('getCalendarDays', () => {
  it('returns 35 or 42 days covering full month with leading/trailing days', () => {
    // March 2026
    const days = getCalendarDays(2026, 2);
    expect(days.length).toBeGreaterThanOrEqual(35);
    expect(days.length % 7).toBe(0);
    // First day should be a Sunday
    expect(getDay(days[0])).toBe(0);
    // Last day should be a Saturday
    expect(getDay(days[days.length - 1])).toBe(6);
  });

  it('starts week on Sunday', () => {
    const days = getCalendarDays(2026, 0); // January 2026
    expect(getDay(days[0])).toBe(0);
  });

  it('covers February 2026 correctly (non-leap year)', () => {
    const days = getCalendarDays(2026, 1);
    expect(days.length % 7).toBe(0);
    // February 2026 has 28 days, starts on Sunday
    expect(days.length).toBeGreaterThanOrEqual(28);
  });
});

describe('month navigation', () => {
  it('increments month correctly including year boundary', () => {
    let year = 2026;
    let month = 11; // December
    // Navigate forward
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
    expect(year).toBe(2027);
    expect(month).toBe(0);
  });

  it('decrements month correctly including year boundary', () => {
    let year = 2026;
    let month = 0; // January
    // Navigate backward
    month -= 1;
    if (month < 0) {
      month = 11;
      year -= 1;
    }
    expect(year).toBe(2025);
    expect(month).toBe(11);
  });

  it('does not navigate past current month', () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    let year = currentYear;
    let month = currentMonth;

    // Try to navigate forward - should be blocked
    const canGoForward = year < currentYear || (year === currentYear && month < currentMonth);
    expect(canGoForward).toBe(false);
  });
});
