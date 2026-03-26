import { create } from 'zustand';
import { db } from '../db/database';
import { scheduleDaily } from '../lib/notifications';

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
  next: () => void;
  back: () => void;
  setReminderTime: (time: string) => void;
  setReminderTone: (tone: string) => void;
  toggleGoal: (goal: string) => void;
  setResearchDataOptIn: (value: boolean) => void;
  completeOnboarding: () => Promise<void>;
  skipOnboarding: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  currentStep: 0,
  direction: 1,
  reminderTime: ONBOARDING_DEFAULTS.reminderTime,
  reminderTone: ONBOARDING_DEFAULTS.reminderTone,
  goals: [],
  researchDataOptIn: ONBOARDING_DEFAULTS.researchDataOptIn,

  next: () => set((state) => ({ currentStep: state.currentStep + 1, direction: 1 })),

  back: () => set((state) => ({
    currentStep: Math.max(0, state.currentStep - 1),
    direction: -1,
  })),

  setReminderTime: (time) => set({ reminderTime: time }),

  setReminderTone: (tone) => set({ reminderTone: tone }),

  toggleGoal: (goal) => set((state) => {
    if (state.goals.includes(goal)) {
      return { goals: state.goals.filter((g) => g !== goal) };
    }
    if (state.goals.length >= 2) {
      return state;
    }
    return { goals: [...state.goals, goal] };
  }),

  setResearchDataOptIn: (value) => set({ researchDataOptIn: value }),

  completeOnboarding: async () => {
    const { reminderTime, reminderTone, goals, researchDataOptIn } = get();
    await db.preferences.bulkPut([
      { key: 'reminderTime', value: reminderTime },
      { key: 'reminderTone', value: reminderTone },
      { key: 'goals', value: goals },
      { key: 'researchDataOptIn', value: researchDataOptIn },
      { key: 'hasCompletedOnboarding', value: true },
    ]);
    // Schedule first daily notification if permission was granted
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
}));
