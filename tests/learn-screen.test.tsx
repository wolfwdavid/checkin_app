// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

// Mock react-router
const mockNavigate = vi.fn();
const mockSearchParams = new URLSearchParams();
vi.mock('react-router', () => ({
  useNavigate: () => mockNavigate,
  useSearchParams: () => [mockSearchParams],
}));

// Mock dexie-react-hooks
vi.mock('dexie-react-hooks', () => ({
  useLiveQuery: (fn: () => unknown) => undefined,
}));

// Mock react-lite-youtube-embed for VideoCard
vi.mock('react-lite-youtube-embed', () => ({
  default: ({ id, title }: { id: string; title: string }) => (
    <div data-testid="lite-youtube" data-id={id}>{title}</div>
  ),
}));
vi.mock('react-lite-youtube-embed/dist/LiteYouTubeEmbed.css', () => ({}));

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

import { LearnScreen } from '../src/screens/LearnScreen';

describe('LearnScreen', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders screen title "Learn the method"', () => {
    render(<LearnScreen />);
    expect(screen.getByText('Learn the method')).toBeInTheDocument();
  });

  it('renders video card with Simone\'s teaching video (LERN-01)', () => {
    render(<LearnScreen />);
    expect(
      screen.getByText('Simone explains the C.H.E.C.K.-I.N. method')
    ).toBeInTheDocument();
  });

  it('renders all 7 method steps (LERN-02)', () => {
    render(<LearnScreen />);
    const stepElements = screen.getAllByTestId(/^step-/);
    expect(stepElements).toHaveLength(7);

    expect(screen.getByText('Close')).toBeInTheDocument();
    expect(screen.getByText('Honor')).toBeInTheDocument();
    expect(screen.getByText('Exhale')).toBeInTheDocument();
    expect(screen.getByText('Kindness')).toBeInTheDocument();
    expect(screen.getByText('Insight')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('renders practice cards (LERN-03)', () => {
    render(<LearnScreen />);
    expect(
      screen.getByText('Small pauses build big change')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Habits form through repetition, not perfection')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Your body keeps the score')
    ).toBeInTheDocument();
  });

  it('renders when-to-use chips (LERN-04)', () => {
    render(<LearnScreen />);
    expect(screen.getByText('During a bathroom break')).toBeInTheDocument();
    expect(screen.getByText('Before a meeting')).toBeInTheDocument();
    expect(screen.getByText('Before bed')).toBeInTheDocument();
    expect(screen.getByText('After lunch')).toBeInTheDocument();
  });

  it('renders section headings', () => {
    render(<LearnScreen />);
    expect(screen.getByText('The 7 steps')).toBeInTheDocument();
    expect(screen.getByText('Why regular practice helps')).toBeInTheDocument();
    expect(screen.getByText('When to use it')).toBeInTheDocument();
  });
});
