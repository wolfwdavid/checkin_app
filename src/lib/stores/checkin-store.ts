import { writable } from 'svelte/store';
import type { StepResponse } from '$lib/db/database';

interface GridPosition {
  x: number;
  y: number;
}

interface CheckInSessionState {
  currentStep: number;
  direction: number;
  responses: Map<string, StepResponse>;
  contentment: number;
  focus: number;
  nowStatePosition: GridPosition | null;
  justRealPosition: GridPosition | null;
}

function createCheckInStore() {
  const { subscribe, set, update } = writable<CheckInSessionState>({
    currentStep: 0,
    direction: 1,
    responses: new Map(),
    contentment: 3,
    focus: 3,
    nowStatePosition: null,
    justRealPosition: null,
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
    setContentment: (contentment: number, focus: number) =>
      update((s) => ({ ...s, contentment, focus })),
    setNowStatePosition: (position: GridPosition) =>
      update((s) => ({ ...s, nowStatePosition: position })),
    setJustRealPosition: (position: GridPosition) =>
      update((s) => ({ ...s, justRealPosition: position })),
    reset: () => set({
      currentStep: 0,
      direction: 1,
      responses: new Map(),
      contentment: 3,
      focus: 3,
      nowStatePosition: null,
      justRealPosition: null,
    }),
  };
}

export const checkinStore = createCheckInStore();
