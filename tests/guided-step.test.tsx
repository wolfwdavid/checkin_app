/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { METHOD_STEPS } from '../src/content/method-steps';
import { GuidedStep } from '../src/screens/checkin/GuidedStep';

// Mock ChipSelector to inspect props
vi.mock('../src/components/checkin/ChipSelector', () => ({
  ChipSelector: (props: Record<string, unknown>) => (
    <div
      data-testid="chip-selector"
      data-options={JSON.stringify(props.options)}
      data-allow-other={String(props.allowOther ?? false)}
      data-optional={String(props.optional ?? false)}
    />
  ),
}));

const noop = () => {};

describe('GuidedStep', () => {
  it('Close step (none type) does NOT render ChipSelector or textarea', () => {
    const step = METHOD_STEPS[0]; // Close
    render(<GuidedStep step={step} response={undefined} onResponseChange={noop} />);
    expect(screen.queryByTestId('chip-selector')).toBeNull();
    expect(screen.queryByPlaceholderText('What did you notice?')).toBeNull();
    expect(screen.getByText('Close')).toBeTruthy();
  });

  it('Create step renders ChipSelector with correct options and allowOther', () => {
    const step = METHOD_STEPS[3]; // Create
    render(<GuidedStep step={step} response={undefined} onResponseChange={noop} />);
    const chip = screen.getByTestId('chip-selector');
    expect(JSON.parse(chip.getAttribute('data-options')!)).toEqual([
      'Calm', 'Focus', 'Patience', 'Courage', 'Kindness', 'Energy', 'Clarity',
    ]);
    expect(chip.getAttribute('data-allow-other')).toBe('true');
  });

  it('Kindness step renders ChipSelector with affirmation options and optional', () => {
    const step = METHOD_STEPS[4]; // Kindness
    render(<GuidedStep step={step} response={undefined} onResponseChange={noop} />);
    const chip = screen.getByTestId('chip-selector');
    const options = JSON.parse(chip.getAttribute('data-options')!);
    expect(options).toContain('I am doing my best');
    expect(options).toContain('I am enough');
    expect(chip.getAttribute('data-optional')).toBe('true');
  });

  it('Insight step renders textarea element', () => {
    const step = METHOD_STEPS[5]; // Insight
    render(<GuidedStep step={step} response={undefined} onResponseChange={noop} />);
    expect(screen.getByPlaceholderText('What did you notice?')).toBeTruthy();
    expect(screen.queryByTestId('chip-selector')).toBeNull();
  });

  it('New step renders ChipSelector with action options and allowOther', () => {
    const step = METHOD_STEPS[6]; // New
    render(<GuidedStep step={step} response={undefined} onResponseChange={noop} />);
    const chip = screen.getByTestId('chip-selector');
    const options = JSON.parse(chip.getAttribute('data-options')!);
    expect(options).toContain('Take a walk');
    expect(options).toContain('Drink water');
    expect(chip.getAttribute('data-allow-other')).toBe('true');
  });
});
