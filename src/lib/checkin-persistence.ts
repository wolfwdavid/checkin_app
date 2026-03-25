import { db, type StepResponse } from '../db/database';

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
