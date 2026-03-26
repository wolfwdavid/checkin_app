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

// Mock dexie-react-hooks (used by useCheckInData)
vi.mock('dexie-react-hooks', () => ({
  useLiveQuery: (fn: () => unknown) => undefined,
}));

// Mock checkin-persistence
vi.mock('../src/lib/checkin-persistence', () => ({
  saveQuickLog: vi.fn(() => Promise.resolve()),
}));

// Mock celebration
vi.mock('../src/lib/celebration', () => ({
  fireBalloons: vi.fn(),
}));

// Mock canvas-confetti (transitive dependency)
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

// Mock react-lite-youtube-embed for VideoCard
vi.mock('react-lite-youtube-embed', () => ({
  default: ({ id, title }: { id: string; title: string }) => (
    <div data-testid="lite-youtube" data-id={id}>{title}</div>
  ),
}));
vi.mock('react-lite-youtube-embed/dist/LiteYouTubeEmbed.css', () => ({}));

import { HomeScreen } from '../src/screens/HomeScreen';

describe('HomeScreen', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders greeting text containing "Good" (HOME-01)', () => {
    render(<HomeScreen />);
    expect(screen.getByText(/^Good (morning|afternoon|evening)$/)).toBeInTheDocument();
  });

  it('renders "Start Check-In" button (HOME-01, CHKN-01)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Start Check-In')).toBeInTheDocument();
  });

  it('renders "I did it!" button (HOME-02, CHKN-10)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('I did it!')).toBeInTheDocument();
  });

  it('renders contentment card with empty state text when no data (HOME-03)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Complete a check-in to see your score')).toBeInTheDocument();
  });

  it('renders last process card with empty state text when no data (HOME-04)', () => {
    render(<HomeScreen />);
    expect(screen.getByText(/haven't checked in yet/)).toBeInTheDocument();
  });

  it('renders activity strip with "This Week" text (HOME-05)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('This Week')).toBeInTheDocument();
  });

  it('renders refresher card with "Need a refresher?" text (HOME-06)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Need a refresher?')).toBeInTheDocument();
  });

  it('renders VideoCard with teaching video title (HOME-07)', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Simone explains the C.H.E.C.K.-I.N. method')).toBeInTheDocument();
  });

  it('renders "Ready for your daily reset?" subtitle', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Ready for your daily reset?')).toBeInTheDocument();
  });
});
