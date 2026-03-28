import { writable, get } from 'svelte/store';
import { db } from '$lib/db/database';
import { scheduleDaily } from '$lib/utils/notifications';

export const ONBOARDING_DEFAULTS = {
  reminderTime: '08:00',
  reminderTone: 'gentle',
  goals: [] as string[],
  researchDataOptIn: false,
} as const;

interface OnboardingState {
  currentStep: number;
  direction: number;
  reminderTime: string;
  reminderTone: string;
  goals: string[];
  researchDataOptIn: boolean;
}

function createOnboardingStore() {
  const store = writable<OnboardingState>({
    currentStep: 0,
    direction: 1,
    reminderTime: ONBOARDING_DEFAULTS.reminderTime,
    reminderTone: ONBOARDING_DEFAULTS.reminderTone,
    goals: [],
    researchDataOptIn: ONBOARDING_DEFAULTS.researchDataOptIn,
  });

  const { subscribe, set, update } = store;

  return {
    subscribe,
    next: () => update((s) => ({ ...s, currentStep: s.currentStep + 1, direction: 1 })),
    back: () =>
      update((s) => ({
        ...s,
        currentStep: Math.max(0, s.currentStep - 1),
        direction: -1,
      })),
    setReminderTime: (time: string) => update((s) => ({ ...s, reminderTime: time })),
    setReminderTone: (tone: string) => update((s) => ({ ...s, reminderTone: tone })),
    toggleGoal: (goal: string) =>
      update((s) => {
        if (s.goals.includes(goal)) {
          return { ...s, goals: s.goals.filter((g) => g !== goal) };
        }
        if (s.goals.length >= 2) return s;
        return { ...s, goals: [...s.goals, goal] };
      }),
    setResearchDataOptIn: (value: boolean) => update((s) => ({ ...s, researchDataOptIn: value })),
    completeOnboarding: async () => {
      const { reminderTime, reminderTone, goals, researchDataOptIn } = get(store);
      await db.preferences.bulkPut([
        { key: 'reminderTime', value: reminderTime },
        { key: 'reminderTone', value: reminderTone },
        { key: 'goals', value: goals },
        { key: 'researchDataOptIn', value: researchDataOptIn },
        { key: 'hasCompletedOnboarding', value: true },
      ]);
      scheduleDaily(reminderTime);
    },
    skipOnboarding: async () => {
      await db.preferences.bulkPut([
        { key: 'reminderTime', value: ONBOARDING_DEFAULTS.reminderTime },
        { key: 'reminderTone', value: ONBOARDING_DEFAULTS.reminderTone },
        { key: 'goals', value: ONBOARDING_DEFAULTS.goals },
        { key: 'researchDataOptIn', value: ONBOARDING_DEFAULTS.researchDataOptIn },
        { key: 'hasCompletedOnboarding', value: true },
      ]);
    },
    reset: () =>
      set({
        currentStep: 0,
        direction: 1,
        reminderTime: ONBOARDING_DEFAULTS.reminderTime,
        reminderTone: ONBOARDING_DEFAULTS.reminderTone,
        goals: [],
        researchDataOptIn: ONBOARDING_DEFAULTS.researchDataOptIn,
      }),
  };
}

export const onboardingStore = createOnboardingStore();
