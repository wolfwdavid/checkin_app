import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

export function useHasCompletedOnboarding(): { isLoading: boolean; hasCompleted: boolean } {
  const pref = useLiveQuery(() => db.preferences.get('hasCompletedOnboarding'));

  return {
    isLoading: pref === undefined,
    hasCompleted: pref?.value === true,
  };
}
