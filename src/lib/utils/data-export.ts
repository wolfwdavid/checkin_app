import { db } from '$lib/db/database';

function csvEscape(value: unknown): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportAsJSON(): Promise<void> {
  const [checkIns, contentmentLogs, dailyPrompts] = await Promise.all([
    db.checkIns.toArray(),
    db.contentmentLogs.toArray(),
    db.dailyPrompts.toArray(),
  ]);
  const data = {
    checkIns,
    contentmentLogs,
    dailyPrompts,
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `checkin-export-${new Date().toISOString().slice(0, 10)}.json`);
}

export async function exportAsCSV(): Promise<void> {
  const [checkIns, contentmentLogs, dailyPrompts] = await Promise.all([
    db.checkIns.toArray(),
    db.contentmentLogs.toArray(),
    db.dailyPrompts.toArray(),
  ]);

  let csv = '--- Check-Ins ---\n';
  csv += 'id,date,type,completedAt\n';
  csv += checkIns.map(c => [c.id, c.date, c.type, c.completedAt].map(csvEscape).join(',')).join('\n');

  csv += '\n\n--- Contentment Logs ---\n';
  csv += 'id,date,level,focus,stress,mood,word,note,recordedAt\n';
  csv += contentmentLogs.map(c =>
    [c.id, c.date, c.level, c.focus, c.stress, c.mood, c.word, c.note, c.recordedAt].map(csvEscape).join(',')
  ).join('\n');

  csv += '\n\n--- Daily Prompts ---\n';
  csv += 'id,date,lastProcessDate,lastProcessTime,contentmentLevel,word,note,action,respondedAt\n';
  csv += dailyPrompts.map(d =>
    [d.id, d.date, d.lastProcessDate, d.lastProcessTime, d.contentmentLevel, d.word, d.note, d.action, d.respondedAt].map(csvEscape).join(',')
  ).join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  triggerDownload(blob, `checkin-export-${new Date().toISOString().slice(0, 10)}.csv`);
}
