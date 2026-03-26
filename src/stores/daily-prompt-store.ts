import { create } from 'zustand';

interface DailyPromptState {
  isOpen: boolean;
  currentStep: number;
  skippedToday: boolean;
  lastProcess: string | null;
  contentmentLevel: number | null;
  word: string;
  note: string;
  open: () => void;
  close: () => void;
  skip: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setLastProcess: (value: string) => void;
  setContentmentLevel: (level: number) => void;
  setWord: (word: string) => void;
  setNote: (note: string) => void;
  reset: () => void;
}

export const useDailyPromptStore = create<DailyPromptState>((set) => ({
  isOpen: false,
  currentStep: 0,
  skippedToday: false,
  lastProcess: null,
  contentmentLevel: null,
  word: '',
  note: '',
  open: () => set({ isOpen: true, currentStep: 0 }),
  close: () => set({ isOpen: false }),
  skip: () => set({ isOpen: false, skippedToday: true }),
  nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 4) })),
  prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 0) })),
  setLastProcess: (value) => set({ lastProcess: value }),
  setContentmentLevel: (level) => set({ contentmentLevel: level }),
  setWord: (word) => set({ word }),
  setNote: (note) => set({ note }),
  reset: () => set({
    isOpen: false, currentStep: 0, skippedToday: false,
    lastProcess: null, contentmentLevel: null, word: '', note: '',
  }),
}));
