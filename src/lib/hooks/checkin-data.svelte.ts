import { liveQuery } from 'dexie';
import { useLiveQuery } from './dexie.svelte';
import { db } from '$lib/db/database';
import type { CheckIn, ContentmentLog } from '$lib/db/database';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';

export function useTodayContentment() {
  const today = format(new Date(), 'yyyy-MM-dd');
  return useLiveQuery(() => db.contentmentLogs.where('date').equals(today).first());
}

export function useLastCheckIn() {
  return useLiveQuery(() => db.checkIns.orderBy('completedAt').reverse().first());
}

export function useWeekActivity() {
  const weekAgo = format(subDays(new Date(), 6), 'yyyy-MM-dd');
  return useLiveQuery(() => db.checkIns.where('date').aboveOrEqual(weekAgo).toArray());
}

export function useMonthCheckIns(getYear: () => number, getMonth: () => number) {
  let value = $state<CheckIn[] | undefined>(undefined);

  $effect(() => {
    const y = getYear();
    const m = getMonth();
    const startDate = format(startOfMonth(new Date(y, m)), 'yyyy-MM-dd');
    const endDate = format(endOfMonth(new Date(y, m)), 'yyyy-MM-dd');

    const observable = liveQuery(() =>
      db.checkIns.where('date').between(startDate, endDate, true, true).toArray(),
    );
    const sub = observable.subscribe({
      next: (result) => { value = result; },
      error: (err) => { console.error('liveQuery error:', err); },
    });
    return () => sub.unsubscribe();
  });

  return { get value() { return value; } };
}

export function useMonthContentment(getYear: () => number, getMonth: () => number) {
  let value = $state<ContentmentLog[] | undefined>(undefined);

  $effect(() => {
    const y = getYear();
    const m = getMonth();
    const startDate = format(startOfMonth(new Date(y, m)), 'yyyy-MM-dd');
    const endDate = format(endOfMonth(new Date(y, m)), 'yyyy-MM-dd');

    const observable = liveQuery(() =>
      db.contentmentLogs.where('date').between(startDate, endDate, true, true).toArray(),
    );
    const sub = observable.subscribe({
      next: (result) => { value = result; },
      error: (err) => { console.error('liveQuery error:', err); },
    });
    return () => sub.unsubscribe();
  });

  return { get value() { return value; } };
}

export function useContentmentTrend(days: number) {
  const startDate = format(subDays(new Date(), days - 1), 'yyyy-MM-dd');
  return useLiveQuery(() =>
    db.contentmentLogs.where('date').aboveOrEqual(startDate).toArray(),
  );
}

export function useCheckInFrequency(days: number) {
  const startDate = format(subDays(new Date(), days - 1), 'yyyy-MM-dd');
  return useLiveQuery(() =>
    db.checkIns.where('date').aboveOrEqual(startDate).toArray(),
  );
}

export function useUnlockedStepCount() {
  return useLiveQuery(async () => {
    const allCheckIns = await db.checkIns.toArray();
    const uniqueDays = new Set(allCheckIns.map((c) => c.date));
    return Math.min(uniqueDays.size, 7);
  });
}

export function useTodayPromptStatus() {
  const today = format(new Date(), 'yyyy-MM-dd');
  return useLiveQuery(() => db.dailyPrompts.where('date').equals(today).first());
}

export function useDayDetails(date: string) {
  return {
    checkIns: useLiveQuery(() => db.checkIns.where('date').equals(date).toArray()),
    contentment: useLiveQuery(() => db.contentmentLogs.where('date').equals(date).toArray()),
    prompt: useLiveQuery(() => db.dailyPrompts.where('date').equals(date).first()),
  };
}
