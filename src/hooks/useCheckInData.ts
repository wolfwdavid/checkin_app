import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { format, subDays } from 'date-fns';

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
