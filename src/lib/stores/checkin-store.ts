import { writable } from 'svelte/store';
import type { StepResponse } from '$lib/db/database';

interface CheckInSessionState {
  currentStep: number;
  direction: number;
  responses: Map<string, StepResponse>;
}

function createCheckInStore() {
  const { subscribe, set, update } = writable<CheckInSessionState>({
    currentStep: 0,
    direction: 1,
    responses: new Map(),
  });

  return {
    subscribe,
    next: () => update((s) => ({ ...s, currentStep: s.currentStep + 1, direction: 1 })),
    back: () => update((s) => ({ ...s, currentStep: Math.max(0, s.currentStep - 1), direction: -1 })),
    goToStep: (step: number) =>
      update((s) => ({
        ...s,
        currentStep: step,
        direction: step > s.currentStep ? 1 : -1,
      })),
    setResponse: (stepId: string, response: StepResponse) =>
      update((s) => {
        const next = new Map(s.responses);
        next.set(stepId, response);
        return { ...s, responses: next };
      }),
    reset: () => set({ currentStep: 0, direction: 1, responses: new Map() }),
  };
}

export const checkinStore = createCheckInStore();
