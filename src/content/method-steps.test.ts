// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { METHOD_STEPS } from './method-steps';

describe('METHOD_STEPS', () => {
  it('exports exactly 7 steps', () => {
    expect(METHOD_STEPS).toHaveLength(7);
  });

  it('spells C.H.E.C.K.I.N. with step letters', () => {
    const letters = METHOD_STEPS.map(s => s.letter).join('');
    expect(letters).toBe('CHECKIN');
  });

  it('every step has required fields', () => {
    for (const step of METHOD_STEPS) {
      expect(step.id).toBeTruthy();
      expect(step.letter).toBeTruthy();
      expect(step.name).toBeTruthy();
      expect(step.headline).toBeTruthy();
      expect(step.body).toBeTruthy();
      expect(step.iconKey).toBeTruthy();
      expect(['none', 'chips', 'text', 'chips-with-other']).toContain(step.inputType);
    }
  });

  it('steps with chips inputType have chipOptions', () => {
    const chipSteps = METHOD_STEPS.filter(s => s.inputType === 'chips' || s.inputType === 'chips-with-other');
    for (const step of chipSteps) {
      expect(step.chipOptions).toBeDefined();
      expect(step.chipOptions!.length).toBeGreaterThan(0);
    }
  });
});
