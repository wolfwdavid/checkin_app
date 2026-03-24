// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Dexie database - factory must not reference external variables
vi.mock('../src/db/database', () => ({
  db: {
    preferences: {
      bulkPut: vi.fn().mockResolvedValue(undefined),
    },
  },
}));

import { useOnboardingStore, ONBOARDING_DEFAULTS } from '../src/stores/onboarding-store';
import { db } from '../src/db/database';

const mockBulkPut = db.preferences.bulkPut as ReturnType<typeof vi.fn>;

describe('onboarding-store', () => {
  beforeEach(() => {
    // Reset store to initial state
    useOnboardingStore.setState({
      currentStep: 0,
      direction: 1,
      reminderTime: ONBOARDING_DEFAULTS.reminderTime,
      reminderTone: ONBOARDING_DEFAULTS.reminderTone,
      goals: [],
      researchDataOptIn: ONBOARDING_DEFAULTS.researchDataOptIn,
    });
    mockBulkPut.mockClear();
  });

  it('next() increments currentStep and sets direction=1', () => {
    useOnboardingStore.getState().next();
    const state = useOnboardingStore.getState();
    expect(state.currentStep).toBe(1);
    expect(state.direction).toBe(1);
  });

  it('back() decrements currentStep and sets direction=-1', () => {
    useOnboardingStore.setState({ currentStep: 2 });
    useOnboardingStore.getState().back();
    const state = useOnboardingStore.getState();
    expect(state.currentStep).toBe(1);
    expect(state.direction).toBe(-1);
  });

  it('back() does not go below 0', () => {
    useOnboardingStore.setState({ currentStep: 0 });
    useOnboardingStore.getState().back();
    const state = useOnboardingStore.getState();
    expect(state.currentStep).toBe(0);
    expect(state.direction).toBe(-1);
  });

  it('toggleGoal adds a goal', () => {
    useOnboardingStore.getState().toggleGoal('stress');
    expect(useOnboardingStore.getState().goals).toEqual(['stress']);
  });

  it('toggleGoal removes a goal when called again', () => {
    useOnboardingStore.setState({ goals: ['stress'] });
    useOnboardingStore.getState().toggleGoal('stress');
    expect(useOnboardingStore.getState().goals).toEqual([]);
  });

  it('toggleGoal enforces max 2 goals', () => {
    useOnboardingStore.setState({ goals: ['stress', 'focus'] });
    useOnboardingStore.getState().toggleGoal('sleep');
    expect(useOnboardingStore.getState().goals).toEqual(['stress', 'focus']);
  });

  it('toggleGoal allows removing when at max', () => {
    useOnboardingStore.setState({ goals: ['stress', 'focus'] });
    useOnboardingStore.getState().toggleGoal('stress');
    expect(useOnboardingStore.getState().goals).toEqual(['focus']);
  });

  it('skipOnboarding writes default values to Dexie', async () => {
    await useOnboardingStore.getState().skipOnboarding();
    expect(mockBulkPut).toHaveBeenCalledOnce();
    const args = mockBulkPut.mock.calls[0][0];
    expect(args).toEqual(
      expect.arrayContaining([
        { key: 'reminderTime', value: '08:00' },
        { key: 'reminderTone', value: 'gentle' },
        { key: 'goals', value: [] },
        { key: 'researchDataOptIn', value: false },
        { key: 'hasCompletedOnboarding', value: true },
      ])
    );
    expect(args).toHaveLength(5);
  });

  it('completeOnboarding writes user-selected values to Dexie', async () => {
    useOnboardingStore.setState({
      reminderTime: '09:30',
      reminderTone: 'firm',
      goals: ['stress', 'focus'],
      researchDataOptIn: true,
    });
    await useOnboardingStore.getState().completeOnboarding();
    expect(mockBulkPut).toHaveBeenCalledOnce();
    const args = mockBulkPut.mock.calls[0][0];
    expect(args).toEqual(
      expect.arrayContaining([
        { key: 'reminderTime', value: '09:30' },
        { key: 'reminderTone', value: 'firm' },
        { key: 'goals', value: ['stress', 'focus'] },
        { key: 'researchDataOptIn', value: true },
        { key: 'hasCompletedOnboarding', value: true },
      ])
    );
    expect(args).toHaveLength(5);
  });
});
