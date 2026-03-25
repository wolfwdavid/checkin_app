import Dexie, { type Table } from 'dexie';

export interface StepResponse {
  stepId: string;
  selections?: string[];
  freeText?: string;
}

export interface CheckIn {
  id?: number;
  date: string;
  type: 'guided' | 'quick-log';
  completedAt: string;
  steps?: StepResponse[];
}

export interface ContentmentLog {
  id?: number;
  date: string;
  level: number;
  focus?: number;
  stress?: number;
  mood?: number;
  note?: string;
  word?: string;
  recordedAt: string;
}

export interface DailyPrompt {
  id?: number;
  date: string;
  lastProcessDate?: string;
  lastProcessTime?: string;
  contentmentLevel?: number;
  word?: string;
  note?: string;
  action: 'saved' | 'started-checkin' | 'skipped';
  respondedAt: string;
}

export interface UserPreference {
  key: string;
  value: unknown;
}

export class CheckInDB extends Dexie {
  checkIns!: Table<CheckIn>;
  contentmentLogs!: Table<ContentmentLog>;
  dailyPrompts!: Table<DailyPrompt>;
  preferences!: Table<UserPreference>;

  constructor() {
    super('checkin-app');
    this.version(1).stores({
      checkIns: '++id, date, type, completedAt',
      contentmentLogs: '++id, date, recordedAt',
      dailyPrompts: '++id, date, respondedAt',
      preferences: 'key',
    });

    this.version(2).stores({
      checkIns: '++id, date, type, completedAt',
      contentmentLogs: '++id, date, recordedAt',
      dailyPrompts: '++id, date, respondedAt',
      preferences: 'key',
    }).upgrade((tx) => {
      return tx.table('contentmentLogs').toCollection().modify((log) => {
        if (log.focus === undefined) log.focus = null;
        if (log.stress === undefined) log.stress = null;
        if (log.mood === undefined) log.mood = null;
      });
    });
  }
}

export const db = new CheckInDB();
