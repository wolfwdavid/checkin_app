// @vitest-environment node
import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import { CheckInDB } from './database';

describe('CheckInDB', () => {
  let testDb: CheckInDB;

  beforeEach(async () => {
    testDb = new CheckInDB();
    await testDb.delete();
    testDb = new CheckInDB();
  });

  it('should write and read a check-in', async () => {
    const id = await testDb.checkIns.add({
      date: '2026-03-24',
      type: 'guided',
      completedAt: '2026-03-24T10:00:00Z',
    });
    const record = await testDb.checkIns.get(id);
    expect(record?.type).toBe('guided');
  });

  it('should write and read a contentment log', async () => {
    const id = await testDb.contentmentLogs.add({
      date: '2026-03-24',
      level: 4,
      recordedAt: '2026-03-24T10:00:00Z',
    });
    const record = await testDb.contentmentLogs.get(id);
    expect(record?.level).toBe(4);
  });

  it('should write and read a user preference', async () => {
    await testDb.preferences.put({ key: 'reminderTime', value: '09:00' });
    const pref = await testDb.preferences.get('reminderTime');
    expect(pref?.value).toBe('09:00');
  });

  it('should write and read a daily prompt', async () => {
    const id = await testDb.dailyPrompts.add({
      date: '2026-03-24',
      action: 'saved',
      respondedAt: '2026-03-24T10:00:00Z',
    });
    const record = await testDb.dailyPrompts.get(id);
    expect(record?.action).toBe('saved');
  });
});
