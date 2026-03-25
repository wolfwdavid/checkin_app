import { create } from 'zustand';
import { type StepResponse } from '../db/database';

interface CheckInSessionState {
  currentStep: number;
  direction: number;
  responses: Map<string, StepResponse>;
  next: () => void;
  back: () => void;
  goToStep: (step: number) => void;
  setResponse: (stepId: string, response: StepResponse) => void;
  reset: () => void;
}

export const useCheckInStore = create<CheckInSessionState>((set) => ({
  currentStep: 0,
  direction: 1,
  responses: new Map(),
  next: () =>
    set((s) => ({
      currentStep: Math.min(6, s.currentStep + 1),
      direction: 1,
    })),
  back: () =>
    set((s) => ({
      currentStep: Math.max(0, s.currentStep - 1),
      direction: -1,
    })),
  goToStep: (step) =>
    set((s) => ({
      currentStep: step,
      direction: step > s.currentStep ? 1 : -1,
    })),
  setResponse: (stepId, response) =>
    set((s) => {
      const next = new Map(s.responses);
      next.set(stepId, response);
      return { responses: next };
    }),
  reset: () => set({ currentStep: 0, direction: 1, responses: new Map() }),
}));
