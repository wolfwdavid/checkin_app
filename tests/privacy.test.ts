// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

describe('Privacy: no external network calls (FNDN-05)', () => {
  const distDir = path.resolve(__dirname, '../dist');

  function getAllFiles(dir: string): string[] {
    if (!fs.existsSync(dir)) return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries.flatMap(entry => {
      const fullPath = path.join(dir, entry.name);
      return entry.isDirectory() ? getAllFiles(fullPath) : [fullPath];
    });
  }

  function readTextFiles(dir: string): string {
    const files = getAllFiles(dir).filter(f =>
      /\.(js|css|html|json)$/.test(f)
    );
    return files.map(f => fs.readFileSync(f, 'utf-8')).join('\n');
  }

  it('build output contains no external CDN font references', () => {
    // Build if dist/ doesn't exist yet
    if (!fs.existsSync(distDir)) {
      execSync('npx vite build', { stdio: 'pipe', timeout: 60000 });
    }
    const content = readTextFiles(distDir);

    // No Google Fonts CDN
    expect(content).not.toMatch(/fonts\.googleapis\.com/);
    expect(content).not.toMatch(/fonts\.gstatic\.com/);

    // No generic CDN references
    expect(content).not.toMatch(/cdn\.jsdelivr\.net/);
    expect(content).not.toMatch(/unpkg\.com/);
    expect(content).not.toMatch(/cdnjs\.cloudflare\.com/);
  });

  it('build output contains no analytics or tracking scripts', () => {
    const content = readTextFiles(distDir);

    expect(content).not.toMatch(/google-analytics\.com/);
    expect(content).not.toMatch(/googletagmanager\.com/);
    expect(content).not.toMatch(/facebook\.net/);
    expect(content).not.toMatch(/hotjar\.com/);
    expect(content).not.toMatch(/segment\.io/);
    expect(content).not.toMatch(/mixpanel\.com/);
  });
});
