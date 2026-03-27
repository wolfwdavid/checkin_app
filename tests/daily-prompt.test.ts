// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Dexie database
vi.mock('../src/db/database', () => {
  const first = vi.fn().mockResolvedValue(undefined);
  const toArray = vi.fn().mockResolvedValue([]);
  const equals = vi.fn().mockReturnValue({ first });
  const aboveOrEqual = vi.fn().mockReturnValue({ toArray });
  const between = vi.fn().mockReturnValue({ toArray });
  const reverse = vi.fn().mockReturnValue({ first });
  const orderBy = vi.fn().mockReturnValue({ reverse });

  const checkInsAdd = vi.fn().mockResolvedValue(1);
  const checkInsWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });

  const contentmentAdd = vi.fn().mockResolvedValue(1);
  const contentmentWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });

  const dailyPromptsAdd = vi.fn().mockResolvedValue(1);
  const dailyPromptsWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });

  return {
    db: {
      checkIns: { add: checkInsAdd, where: checkInsWhere, orderBy },
      contentmentLogs: { add: contentmentAdd, where: contentmentWhere },
      dailyPrompts: { add: dailyPromptsAdd, where: dailyPromptsWhere },
    },
  };
});

import { saveDailyPrompt } from '../src/lib/checkin-persistence';
import { useDailyPromptStore } from '../src/stores/daily-prompt-store';
import { db } from '../src/db/database';

const mockDailyPromptsAdd = db.dailyPrompts.add as ReturnType<typeof vi.fn>;
const mockContentmentAdd = db.contentmentLogs.add as ReturnType<typeof vi.fn>;

describe('saveDailyPrompt', () => {
  beforeEach(() => {
    mockDailyPromptsAdd.mockClear();
    mockContentmentAdd.mockClear();
  });

  it('saves prompt with lastProcess and contentmentLevel to dailyPrompts table', async () => {
    await saveDailyPrompt('Today', 4);
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    const arg = mockDailyPromptsAdd.mock.calls[0][0];
    expect(arg.lastProcessDate).toBe('Today');
    expect(arg.contentmentLevel).toBe(4);
    expect(arg.action).toBe('saved');
  });

  it('creates contentmentLog when action is saved', async () => {
    await saveDailyPrompt('Yesterday', 3, 'peaceful', 'Good day');
    expect(mockContentmentAdd).toHaveBeenCalledOnce();
    const arg = mockContentmentAdd.mock.calls[0][0];
    expect(arg.level).toBe(3);
    expect(arg.word).toBe('peaceful');
  });

  it('does not create contentmentLog when action is skipped', async () => {
    await saveDailyPrompt('Today', 0, undefined, undefined, 'skipped');
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    expect(mockContentmentAdd).not.toHaveBeenCalled();
  });

  it('stores optional word and note', async () => {
    await saveDailyPrompt('Today', 5, 'grateful', 'A wonderful day');
    const arg = mockDailyPromptsAdd.mock.calls[0][0];
    expect(arg.word).toBe('grateful');
    expect(arg.note).toBe('A wonderful day');
  });

  it('saves dailyPrompt with null contentmentLevel when contentment step was skipped', async () => {
    await saveDailyPrompt('Today', null);
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    const arg = mockDailyPromptsAdd.mock.calls[0][0];
    expect(arg.contentmentLevel).toBeNull();
    expect(arg.action).toBe('saved');
  });

  it('does not create contentmentLog when contentmentLevel is null', async () => {
    await saveDailyPrompt('Today', null);
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    expect(mockContentmentAdd).not.toHaveBeenCalled();
  });
});

describe('useDailyPromptStore', () => {
  beforeEach(() => {
    useDailyPromptStore.getState().reset();
  });

  it('initializes with isOpen false and skippedToday false', () => {
    const state = useDailyPromptStore.getState();
    expect(state.isOpen).toBe(false);
    expect(state.skippedToday).toBe(false);
  });

  it('open() sets isOpen true and currentStep 0', () => {
    useDailyPromptStore.getState().open();
    const state = useDailyPromptStore.getState();
    expect(state.isOpen).toBe(true);
    expect(state.currentStep).toBe(0);
  });

  it('skip() sets isOpen false and skippedToday true', () => {
    useDailyPromptStore.getState().open();
    useDailyPromptStore.getState().skip();
    const state = useDailyPromptStore.getState();
    expect(state.isOpen).toBe(false);
    expect(state.skippedToday).toBe(true);
  });

  it('nextStep() advances currentStep by 1 up to max 4', () => {
    useDailyPromptStore.getState().open();
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(1);
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(2);
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(3);
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(4);
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(4); // capped
  });

  it('prevStep() decreases currentStep by 1 down to 0', () => {
    useDailyPromptStore.getState().open();
    useDailyPromptStore.getState().nextStep();
    useDailyPromptStore.getState().nextStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(2);
    useDailyPromptStore.getState().prevStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(1);
    useDailyPromptStore.getState().prevStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(0);
    useDailyPromptStore.getState().prevStep();
    expect(useDailyPromptStore.getState().currentStep).toBe(0); // capped
  });

  it('reset() restores all fields to defaults', () => {
    const store = useDailyPromptStore.getState();
    store.open();
    store.setLastProcess('Today');
    store.setContentmentLevel(4);
    store.setWord('happy');
    store.setNote('A note');
    store.nextStep();
    store.reset();

    const state = useDailyPromptStore.getState();
    expect(state.isOpen).toBe(false);
    expect(state.currentStep).toBe(0);
    expect(state.skippedToday).toBe(false);
    expect(state.lastProcess).toBeNull();
    expect(state.contentmentLevel).toBeNull();
    expect(state.word).toBe('');
    expect(state.note).toBe('');
  });
});
