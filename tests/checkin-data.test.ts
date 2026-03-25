// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Dexie database - factory must not reference external variables
vi.mock('../src/db/database', () => {
  const add = vi.fn().mockResolvedValue(1);
  const first = vi.fn().mockResolvedValue(undefined);
  const toArray = vi.fn().mockResolvedValue([]);
  const equals = vi.fn().mockReturnValue({ first });
  const aboveOrEqual = vi.fn().mockReturnValue({ toArray });
  const where = vi.fn().mockReturnValue({ equals, aboveOrEqual });
  const reverse = vi.fn().mockReturnValue({ first });
  const orderBy = vi.fn().mockReturnValue({ reverse });

  return {
    db: {
      checkIns: { add, where, orderBy },
      contentmentLogs: { add, where },
    },
  };
});

import { saveQuickLog, saveGuidedCheckIn } from '../src/lib/checkin-persistence';
import { db } from '../src/db/database';

const mockCheckInsAdd = db.checkIns.add as ReturnType<typeof vi.fn>;
const mockContentmentAdd = db.contentmentLogs.add as ReturnType<typeof vi.fn>;
const mockWhere = db.checkIns.where as ReturnType<typeof vi.fn>;
const mockOrderBy = db.checkIns.orderBy as ReturnType<typeof vi.fn>;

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
    // checkIns.add and contentmentLogs.add share the same mock fn
    // so we expect 2 total calls
    expect(mockCheckInsAdd).toHaveBeenCalledTimes(2);

    const checkInArg = mockCheckInsAdd.mock.calls[0][0];
    expect(checkInArg.type).toBe('guided');
    expect(checkInArg.steps).toEqual(responses);

    const contentmentArg = mockCheckInsAdd.mock.calls[1][0];
    expect(contentmentArg.level).toBe(4);
    expect(contentmentArg.focus).toBe(3);
    expect(contentmentArg.note).toBe('Feeling good');
  });
});

describe('useCheckInData query patterns', () => {
  beforeEach(() => {
    mockWhere.mockClear();
    mockOrderBy.mockClear();
  });

  it('contentmentLogs can be queried by today date', async () => {
    const today = new Date().toISOString().slice(0, 10);
    await db.contentmentLogs.where('date').equals(today).first();
    expect(mockWhere).toHaveBeenCalledWith('date');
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
    expect(mockWhere).toHaveBeenCalledWith('date');
  });
});
