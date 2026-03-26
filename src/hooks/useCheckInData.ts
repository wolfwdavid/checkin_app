import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';

export function useTodayContentment() {
  const today = format(new Date(), 'yyyy-MM-dd');
  return useLiveQuery(() =>
    db.contentmentLogs.where('date').equals(today).first(),
  );
}

export function useLastCheckIn() {
  return useLiveQuery(() =>
    db.checkIns.orderBy('completedAt').reverse().first(),
  );
}

export function useWeekActivity() {
  const weekAgo = format(subDays(new Date(), 6), 'yyyy-MM-dd');
  return useLiveQuery(() =>
    db.checkIns.where('date').aboveOrEqual(weekAgo).toArray(),
  );
}

export function useMonthCheckIns(year: number, month: number) {
  const startDate = format(startOfMonth(new Date(year, month)), 'yyyy-MM-dd');
  const endDate = format(endOfMonth(new Date(year, month)), 'yyyy-MM-dd');
  return useLiveQuery(
    () => db.checkIns.where('date').between(startDate, endDate, true, true).toArray(),
    [year, month],
  );
}

export function useMonthContentment(year: number, month: number) {
  const startDate = format(startOfMonth(new Date(year, month)), 'yyyy-MM-dd');
  const endDate = format(endOfMonth(new Date(year, month)), 'yyyy-MM-dd');
  return useLiveQuery(
    () => db.contentmentLogs.where('date').between(startDate, endDate, true, true).toArray(),
    [year, month],
  );
}

export function useContentmentTrend(days: number) {
  const startDate = format(subDays(new Date(), days - 1), 'yyyy-MM-dd');
  return useLiveQuery(
    () => db.contentmentLogs.where('date').aboveOrEqual(startDate).toArray(),
    [days],
  );
}

export function useCheckInFrequency(days: number) {
  const startDate = format(subDays(new Date(), days - 1), 'yyyy-MM-dd');
  return useLiveQuery(
    () => db.checkIns.where('date').aboveOrEqual(startDate).toArray(),
    [days],
  );
}

export function useTodayPromptStatus() {
  const today = format(new Date(), 'yyyy-MM-dd');
  return useLiveQuery(
    () => db.dailyPrompts.where('date').equals(today).first(),
  );
}

export function useDayDetails(date: string) {
  return {
    checkIns: useLiveQuery(() => db.checkIns.where('date').equals(date).toArray(), [date]),
    contentment: useLiveQuery(() => db.contentmentLogs.where('date').equals(date).toArray(), [date]),
    prompt: useLiveQuery(() => db.dailyPrompts.where('date').equals(date).first(), [date]),
  };
}
