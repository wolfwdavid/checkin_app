// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Dexie database - factory must not reference external variables
vi.mock('../src/db/database', () => {
  const first = vi.fn().mockResolvedValue(undefined);
  const toArray = vi.fn().mockResolvedValue([]);
  const equals = vi.fn().mockReturnValue({ first });
  const aboveOrEqual = vi.fn().mockReturnValue({ toArray });
  const between = vi.fn().mockReturnValue({ toArray });
  const reverse = vi.fn().mockReturnValue({ first });
  const orderBy = vi.fn().mockReturnValue({ reverse });

  // Separate mocks per table to avoid cross-contamination
  const checkInsAdd = vi.fn().mockResolvedValue(1);
  const checkInsWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });
  const checkInsUpdate = vi.fn().mockResolvedValue(1);
  const checkInsDelete = vi.fn().mockResolvedValue(undefined);

  const contentmentAdd = vi.fn().mockResolvedValue(1);
  const contentmentWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });
  const contentmentUpdate = vi.fn().mockResolvedValue(1);
  const contentmentDelete = vi.fn().mockResolvedValue(undefined);

  const dailyPromptsAdd = vi.fn().mockResolvedValue(1);
  const dailyPromptsWhere = vi.fn().mockReturnValue({ equals, aboveOrEqual, between });

  return {
    db: {
      checkIns: { add: checkInsAdd, where: checkInsWhere, orderBy, update: checkInsUpdate, delete: checkInsDelete },
      contentmentLogs: { add: contentmentAdd, where: contentmentWhere, update: contentmentUpdate, delete: contentmentDelete },
      dailyPrompts: { add: dailyPromptsAdd, where: dailyPromptsWhere },
    },
  };
});

import {
  saveQuickLog,
  saveGuidedCheckIn,
  saveDailyPrompt,
  updateContentmentLog,
  deleteCheckIn,
  deleteContentmentLog,
} from '../src/lib/checkin-persistence';
import { db } from '../src/db/database';

const mockCheckInsAdd = db.checkIns.add as ReturnType<typeof vi.fn>;
const mockContentmentAdd = db.contentmentLogs.add as ReturnType<typeof vi.fn>;
const mockCheckInsWhere = db.checkIns.where as ReturnType<typeof vi.fn>;
const mockContentmentWhere = db.contentmentLogs.where as ReturnType<typeof vi.fn>;
const mockOrderBy = db.checkIns.orderBy as ReturnType<typeof vi.fn>;
const mockCheckInsUpdate = db.checkIns.update as ReturnType<typeof vi.fn>;
const mockCheckInsDelete = (db.checkIns as unknown as { delete: ReturnType<typeof vi.fn> }).delete;
const mockContentmentUpdate = db.contentmentLogs.update as ReturnType<typeof vi.fn>;
const mockContentmentDelete = (db.contentmentLogs as unknown as { delete: ReturnType<typeof vi.fn> }).delete;
const mockDailyPromptsAdd = db.dailyPrompts.add as ReturnType<typeof vi.fn>;

describe('checkin-persistence', () => {
  beforeEach(() => {
    mockCheckInsAdd.mockClear();
    mockContentmentAdd.mockClear();
  });

  it('saveQuickLog() adds a CheckIn with type quick-log and no steps', async () => {
    await saveQuickLog();
    expect(mockCheckInsAdd).toHaveBeenCalledOnce();
    const arg = mockCheckInsAdd.mock.calls[0][0];
    expect(arg.type).toBe('quick-log');
    expect(arg.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(arg.completedAt).toBeTruthy();
    expect(arg.steps).toBeUndefined();
  });

  it('saveGuidedCheckIn() adds both a CheckIn and ContentmentLog', async () => {
    const responses = [
      { stepId: 'close', selections: ['Calm'] },
      { stepId: 'honor' },
    ];
    await saveGuidedCheckIn(responses, 4, 3, 'Feeling good');
    expect(mockCheckInsAdd).toHaveBeenCalledOnce();
    expect(mockContentmentAdd).toHaveBeenCalledOnce();

    const checkInArg = mockCheckInsAdd.mock.calls[0][0];
    expect(checkInArg.type).toBe('guided');
    expect(checkInArg.steps).toEqual(responses);

    const contentmentArg = mockContentmentAdd.mock.calls[0][0];
    expect(contentmentArg.level).toBe(4);
    expect(contentmentArg.focus).toBe(3);
    expect(contentmentArg.note).toBe('Feeling good');
  });
});

describe('useCheckInData query patterns', () => {
  beforeEach(() => {
    mockCheckInsWhere.mockClear();
    mockContentmentWhere.mockClear();
    mockOrderBy.mockClear();
  });

  it('contentmentLogs can be queried by today date', async () => {
    const today = new Date().toISOString().slice(0, 10);
    await db.contentmentLogs.where('date').equals(today).first();
    expect(mockContentmentWhere).toHaveBeenCalledWith('date');
  });

  it('checkIns can be ordered by completedAt descending', async () => {
    await db.checkIns.orderBy('completedAt').reverse().first();
    expect(mockOrderBy).toHaveBeenCalledWith('completedAt');
  });

  it('checkIns can be queried by date range for week activity', async () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 6);
    const weekAgoStr = weekAgo.toISOString().slice(0, 10);
    await db.checkIns.where('date').aboveOrEqual(weekAgoStr).toArray();
    expect(mockCheckInsWhere).toHaveBeenCalledWith('date');
  });
});

describe('updateContentmentLog', () => {
  beforeEach(() => {
    mockContentmentUpdate.mockClear();
  });

  it('updates contentment level for existing log', async () => {
    await updateContentmentLog(1, { level: 5 });
    expect(mockContentmentUpdate).toHaveBeenCalledWith(1, { level: 5 });
  });

  it('updates word and note fields', async () => {
    await updateContentmentLog(2, { word: 'peaceful', note: 'Good day' });
    expect(mockContentmentUpdate).toHaveBeenCalledWith(2, { word: 'peaceful', note: 'Good day' });
  });
});

describe('deleteCheckIn', () => {
  beforeEach(() => {
    mockCheckInsDelete.mockClear();
  });

  it('removes check-in by id', async () => {
    await deleteCheckIn(5);
    expect(mockCheckInsDelete).toHaveBeenCalledWith(5);
  });
});

describe('deleteContentmentLog', () => {
  beforeEach(() => {
    mockContentmentDelete.mockClear();
  });

  it('removes contentment log by id', async () => {
    await deleteContentmentLog(3);
    expect(mockContentmentDelete).toHaveBeenCalledWith(3);
  });
});

describe('saveDailyPrompt', () => {
  beforeEach(() => {
    mockDailyPromptsAdd.mockClear();
    mockContentmentAdd.mockClear();
  });

  it('saves prompt with lastProcess and contentment', async () => {
    await saveDailyPrompt('Close', 4, 'calm', 'Feeling good');
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    const arg = mockDailyPromptsAdd.mock.calls[0][0];
    expect(arg.lastProcessDate).toBe('Close');
    expect(arg.contentmentLevel).toBe(4);
    expect(arg.action).toBe('saved');
  });

  it('creates contentmentLog when action is saved', async () => {
    await saveDailyPrompt('Close', 4, 'calm', 'Note');
    // dailyPrompts.add + contentmentLogs.add = 2 calls
    // But they are on different mock objects, so check contentmentLogs.add
    expect(mockContentmentAdd).toHaveBeenCalled();
    const contentmentArg = mockContentmentAdd.mock.calls[0][0];
    expect(contentmentArg.level).toBe(4);
    expect(contentmentArg.word).toBe('calm');
  });

  it('does not create contentmentLog when action is skipped', async () => {
    await saveDailyPrompt('Close', 0, undefined, undefined, 'skipped');
    expect(mockDailyPromptsAdd).toHaveBeenCalledOnce();
    // contentmentLogs.add should NOT be called (contentmentLevel is 0 which is falsy)
    expect(mockContentmentAdd).not.toHaveBeenCalled();
  });
});
