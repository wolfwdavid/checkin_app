import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

export function useHasCompletedOnboarding(): { isLoading: boolean; hasCompleted: boolean } {
  const result = useLiveQuery(async () => {
    const pref = await db.preferences.get('hasCompletedOnboarding');
    return pref ?? null; // null = "not found", undefined = "still loading"
  });

  return {
    isLoading: result === undefined,
    hasCompleted: result?.value === true,
  };
}
