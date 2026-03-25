/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';

// Mocks
const fireBalloonsMock = vi.fn();
vi.mock('../src/lib/celebration', () => ({
  fireBalloons: (...args: unknown[]) => fireBalloonsMock(...args),
}));

vi.mock('../src/content/wisdom-quotes', () => ({
  getRandomQuote: () => ({
    text: 'Test wisdom quote',
    source: 'Test Source',
  }),
}));

const saveGuidedCheckInMock = vi.fn().mockResolvedValue(undefined);
vi.mock('../src/lib/checkin-persistence', () => ({
  saveGuidedCheckIn: (...args: unknown[]) => saveGuidedCheckInMock(...args),
}));

// Motion mock to avoid animation issues in tests
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: Record<string, unknown>) => {
      const { initial, animate, exit, transition, custom, onPanEnd, ...rest } = props;
      return <div {...rest}>{children as React.ReactNode}</div>;
    },
    p: ({ children, ...props }: Record<string, unknown>) => {
      const { initial, animate, exit, transition, ...rest } = props;
      return <p {...rest}>{children as React.ReactNode}</p>;
    },
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import { CompletionScreen } from '../src/screens/checkin/CompletionScreen';
import { ContentmentConfirm } from '../src/screens/checkin/ContentmentConfirm';
import { useCheckInStore } from '../src/stores/checkin-store';

describe('CompletionScreen', () => {
  beforeEach(() => {
    fireBalloonsMock.mockClear();
    useCheckInStore.getState().reset();
  });

  it('calls fireBalloons on mount', () => {
    render(
      <MemoryRouter>
        <CompletionScreen />
      </MemoryRouter>,
    );
    expect(fireBalloonsMock).toHaveBeenCalledTimes(1);
  });

  it('renders a wisdom quote', () => {
    render(
      <MemoryRouter>
        <CompletionScreen />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Test wisdom quote/)).toBeTruthy();
    expect(screen.getByText(/Test Source/)).toBeTruthy();
  });

  it('renders "You did it!" heading', () => {
    render(
      <MemoryRouter>
        <CompletionScreen />
      </MemoryRouter>,
    );
    expect(screen.getByText('You did it!')).toBeTruthy();
  });

  it('renders navigation buttons', () => {
    render(
      <MemoryRouter>
        <CompletionScreen />
      </MemoryRouter>,
    );
    expect(screen.getByText('How am I feeling?')).toBeTruthy();
    expect(screen.getByText('Back to Home')).toBeTruthy();
    expect(screen.getByText('Do another check-in')).toBeTruthy();
  });
});

describe('ContentmentConfirm', () => {
  beforeEach(() => {
    saveGuidedCheckInMock.mockClear();
    useCheckInStore.getState().reset();
    // Pre-populate a response in the store
    useCheckInStore.getState().setResponse('close', {
      stepId: 'close',
      selections: ['done'],
    });
  });

  it('renders contentment and focus labels from search params', () => {
    render(
      <MemoryRouter initialEntries={['/checkin/confirm?contentment=4&focus=3']}>
        <Routes>
          <Route path="/checkin/confirm" element={<ContentmentConfirm />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('4')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.getByText('Contentment')).toBeTruthy();
    expect(screen.getByText('Focus')).toBeTruthy();
  });

  it('save button calls saveGuidedCheckIn with correct args', async () => {
    render(
      <MemoryRouter initialEntries={['/checkin/confirm?contentment=4&focus=3']}>
        <Routes>
          <Route path="/checkin/confirm" element={<ContentmentConfirm />} />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>,
    );

    const saveButton = screen.getByText('Save');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(saveGuidedCheckInMock).toHaveBeenCalledTimes(1);
    });

    const callArgs = saveGuidedCheckInMock.mock.calls[0];
    // First arg: responses array
    expect(callArgs[0]).toEqual([{ stepId: 'close', selections: ['done'] }]);
    // Second arg: contentment
    expect(callArgs[1]).toBe(4);
    // Third arg: focus
    expect(callArgs[2]).toBe(3);
  });

  it('shows saved confirmation after save', async () => {
    render(
      <MemoryRouter initialEntries={['/checkin/confirm?contentment=4&focus=3']}>
        <Routes>
          <Route path="/checkin/confirm" element={<ContentmentConfirm />} />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByText('Save'));

    await waitFor(() => {
      expect(screen.getByText('Saved privately on your device')).toBeTruthy();
    });
  });
});
