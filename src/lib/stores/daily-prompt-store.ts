import { writable } from 'svelte/store';

interface DailyPromptState {
  isOpen: boolean;
  currentStep: number;
  skippedToday: boolean;
  lastProcess: string | null;
  contentmentLevel: number | null;
  word: string;
  note: string;
}

function createDailyPromptStore() {
  const { subscribe, set, update } = writable<DailyPromptState>({
    isOpen: false,
    currentStep: 0,
    skippedToday: false,
    lastProcess: null,
    contentmentLevel: null,
    word: '',
    note: '',
  });

  return {
    subscribe,
    open: () => update((s) => ({ ...s, isOpen: true, currentStep: 0 })),
    close: () => update((s) => ({ ...s, isOpen: false })),
    skip: () => update((s) => ({ ...s, isOpen: false, skippedToday: true })),
    nextStep: () => update((s) => ({ ...s, currentStep: Math.min(s.currentStep + 1, 4) })),
    prevStep: () => update((s) => ({ ...s, currentStep: Math.max(s.currentStep - 1, 0) })),
    setLastProcess: (value: string) => update((s) => ({ ...s, lastProcess: value })),
    setContentmentLevel: (level: number) => update((s) => ({ ...s, contentmentLevel: level })),
    setWord: (word: string) => update((s) => ({ ...s, word })),
    setNote: (note: string) => update((s) => ({ ...s, note })),
    reset: () =>
      set({
        isOpen: false,
        currentStep: 0,
        skippedToday: false,
        lastProcess: null,
        contentmentLevel: null,
        word: '',
        note: '',
      }),
  };
}

export const dailyPromptStore = createDailyPromptStore();
