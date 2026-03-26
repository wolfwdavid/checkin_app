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
  useLiveQuery: () => undefined,
}));

// Mock database
vi.mock('../src/db/database', () => ({
  db: {
    preferences: {
      get: vi.fn(),
      put: vi.fn(),
    },
  },
}));

// Mock notifications
vi.mock('../src/lib/notifications', () => ({
  scheduleDaily: vi.fn(),
  cancelNotification: vi.fn(),
  requestNotificationPermission: vi.fn(() => Promise.resolve('default' as NotificationPermission)),
  getNotificationPermission: vi.fn(() => 'default' as NotificationPermission),
}));

// Mock motion/react
vi.mock('motion/react', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => <span {...props}>{children}</span>,
  },
}));

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

// Mock lucide-react
vi.mock('lucide-react', () => ({
  ChevronDown: () => <span data-testid="chevron-down">ChevronDown</span>,
}));

import { SettingsScreen } from '../src/screens/SettingsScreen';

describe('SettingsScreen', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders screen title (Settings)', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('renders section headers', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Reminders')).toBeInTheDocument();
    expect(screen.getByText('Logging')).toBeInTheDocument();
    expect(screen.getByText('Home screen')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  it('STNG-01: renders daily reminder toggle', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Daily reminder')).toBeInTheDocument();
    const switches = screen.getAllByRole('switch');
    expect(switches.length).toBeGreaterThanOrEqual(1);
  });

  it('STNG-02: renders time picker when reminder defaults to enabled', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Reminder time')).toBeInTheDocument();
    const timeInput = screen.getByDisplayValue('08:00');
    expect(timeInput).toBeInTheDocument();
    expect(timeInput).toHaveAttribute('type', 'time');
  });

  it('STNG-03: renders tone selector', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Gentle')).toBeInTheDocument();
    expect(screen.getByText('Practical')).toBeInTheDocument();
    expect(screen.getByText('Warm')).toBeInTheDocument();
    expect(screen.getByText('Minimal')).toBeInTheDocument();
  });

  it('STNG-04: renders open on tap toggle', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Open check-in on reminder tap')).toBeInTheDocument();
  });

  it('STNG-05: renders logging preferences', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Every check-in')).toBeInTheDocument();
    expect(screen.getByText('Daily')).toBeInTheDocument();
    expect(screen.getByText('Weekly')).toBeInTheDocument();
    expect(screen.getByText('Guided')).toBeInTheDocument();
    expect(screen.getByText('Quick log')).toBeInTheDocument();
  });

  it('STNG-06: renders home screen toggles', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Show video on Home')).toBeInTheDocument();
    expect(screen.getByText('Show refresher card on Home')).toBeInTheDocument();
  });

  it('STNG-07: renders privacy expand section', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('What we never collect')).toBeInTheDocument();
  });

  it('STNG-08: renders research toggle', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Anonymous research data')).toBeInTheDocument();
  });

  it('STNG-11: renders about section', () => {
    render(<SettingsScreen />);
    expect(screen.getByText('Version 1.0.0')).toBeInTheDocument();
    expect(screen.getByText(/seven-step daily reset practice/)).toBeInTheDocument();
  });
});
