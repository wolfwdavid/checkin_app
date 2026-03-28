import { db, type StepResponse, type ContentmentLog, type CheckIn } from '$lib/db/database';

export async function saveGuidedCheckIn(
  responses: StepResponse[],
  contentment: number,
  focus: number,
  note?: string,
) {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  await db.checkIns.add({
    date: today,
    type: 'guided',
    completedAt: now,
    steps: responses,
  });
  await db.contentmentLogs.add({
    date: today,
    level: contentment,
    focus,
    note,
    recordedAt: now,
  });
}

export async function saveQuickLog() {
  const now = new Date().toISOString();
  await db.checkIns.add({
    date: now.slice(0, 10),
    type: 'quick-log',
    completedAt: now,
  });
}

export async function saveDailyPrompt(
  lastProcess: string,
  contentmentLevel: number | null,
  word?: string,
  note?: string,
  action: 'saved' | 'started-checkin' | 'skipped' = 'saved',
) {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  await db.dailyPrompts.add({
    date: today,
    lastProcessDate: lastProcess,
    contentmentLevel: contentmentLevel ?? undefined,
    word: word || undefined,
    note: note || undefined,
    action,
    respondedAt: now,
  });
  if (contentmentLevel && action !== 'skipped') {
    await db.contentmentLogs.add({
      date: today,
      level: contentmentLevel,
      word: word || undefined,
      note: note || undefined,
      recordedAt: now,
    });
  }
}

export async function updateContentmentLog(
  id: number,
  updates: Partial<Pick<ContentmentLog, 'level' | 'focus' | 'word' | 'note'>>,
) {
  await db.contentmentLogs.update(id, updates);
}

export async function updateCheckIn(
  id: number,
  updates: Partial<Pick<CheckIn, 'type'>>,
) {
  await db.checkIns.update(id, updates);
}

export async function deleteCheckIn(id: number) {
  await db.checkIns.delete(id);
}

export async function deleteContentmentLog(id: number) {
  await db.contentmentLogs.delete(id);
}
