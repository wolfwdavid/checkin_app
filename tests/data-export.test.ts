import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockCheckIns, mockContentmentLogs, mockDailyPrompts } = vi.hoisted(() => ({
  mockCheckIns: { toArray: vi.fn(() => Promise.resolve([])) },
  mockContentmentLogs: { toArray: vi.fn(() => Promise.resolve([])) },
  mockDailyPrompts: { toArray: vi.fn(() => Promise.resolve([])) },
}));

vi.mock('../src/db/database', () => ({
  db: { checkIns: mockCheckIns, contentmentLogs: mockContentmentLogs, dailyPrompts: mockDailyPrompts },
}));

// Mock DOM APIs needed by triggerDownload (runs in node env, no real DOM)
const mockClick = vi.fn();
const mockAnchor = { href: '', download: '', click: mockClick };

// Polyfill document.createElement for node environment
const mockCreateElement = vi.fn((tag: string) => {
  if (tag === 'a') return mockAnchor;
  return {};
});
(globalThis as Record<string, unknown>).document = { createElement: mockCreateElement };

const createObjectURLSpy = vi.fn(() => 'blob:test-url');
const revokeObjectURLSpy = vi.fn();
(globalThis as Record<string, unknown>).URL = {
  createObjectURL: createObjectURLSpy,
  revokeObjectURL: revokeObjectURLSpy,
};

// Capture Blob constructor calls
let lastBlobParts: BlobPart[] = [];
let lastBlobOptions: BlobPropertyBag | undefined;
const OriginalBlob = globalThis.Blob;
globalThis.Blob = class MockBlob extends OriginalBlob {
  constructor(parts?: BlobPart[], options?: BlobPropertyBag) {
    super(parts, options);
    lastBlobParts = parts ?? [];
    lastBlobOptions = options;
  }
};

import { exportAsJSON, exportAsCSV } from '../src/lib/data-export';

describe('data-export', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCheckIns.toArray.mockResolvedValue([]);
    mockContentmentLogs.toArray.mockResolvedValue([]);
    mockDailyPrompts.toArray.mockResolvedValue([]);
    lastBlobParts = [];
    lastBlobOptions = undefined;
    mockAnchor.href = '';
    mockAnchor.download = '';
  });

  describe('exportAsJSON', () => {
    it('creates blob with correct type', async () => {
      await exportAsJSON();
      expect(lastBlobOptions?.type).toBe('application/json');
    });

    it('queries all tables', async () => {
      await exportAsJSON();
      expect(mockCheckIns.toArray).toHaveBeenCalled();
      expect(mockContentmentLogs.toArray).toHaveBeenCalled();
      expect(mockDailyPrompts.toArray).toHaveBeenCalled();
    });

    it('triggers download with correct filename pattern', async () => {
      await exportAsJSON();
      expect(mockAnchor.download).toMatch(/^checkin-export-\d{4}-\d{2}-\d{2}\.json$/);
      expect(mockClick).toHaveBeenCalled();
    });

    it('includes all tables in exported data', async () => {
      mockCheckIns.toArray.mockResolvedValue([{ id: 1, date: '2026-01-01', type: 'guided', completedAt: '2026-01-01T10:00:00Z' }]);
      await exportAsJSON();
      const content = lastBlobParts[0] as string;
      const parsed = JSON.parse(content);
      expect(parsed).toHaveProperty('checkIns');
      expect(parsed).toHaveProperty('contentmentLogs');
      expect(parsed).toHaveProperty('dailyPrompts');
      expect(parsed).toHaveProperty('exportedAt');
      expect(parsed.checkIns).toHaveLength(1);
    });
  });

  describe('exportAsCSV', () => {
    it('creates blob with correct type', async () => {
      await exportAsCSV();
      expect(lastBlobOptions?.type).toBe('text/csv');
    });

    it('includes section headers', async () => {
      await exportAsCSV();
      const content = lastBlobParts[0] as string;
      expect(content).toContain('--- Check-Ins ---');
      expect(content).toContain('--- Contentment Logs ---');
      expect(content).toContain('--- Daily Prompts ---');
    });

    it('triggers download with correct filename pattern', async () => {
      await exportAsCSV();
      expect(mockAnchor.download).toMatch(/^checkin-export-\d{4}-\d{2}-\d{2}\.csv$/);
      expect(mockClick).toHaveBeenCalled();
    });

    it('creates and clicks anchor for download', async () => {
      await exportAsCSV();
      expect(mockCreateElement).toHaveBeenCalledWith('a');
      expect(createObjectURLSpy).toHaveBeenCalled();
      expect(revokeObjectURLSpy).toHaveBeenCalled();
      expect(mockClick).toHaveBeenCalled();
    });
  });
});
