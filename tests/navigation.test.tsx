/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { HomePlaceholder } from '../src/screens/HomePlaceholder';
import { CheckInPlaceholder } from '../src/screens/CheckInPlaceholder';
import { CalendarPlaceholder } from '../src/screens/CalendarPlaceholder';
import { LearnPlaceholder } from '../src/screens/LearnPlaceholder';
import { SettingsPlaceholder } from '../src/screens/SettingsPlaceholder';

// Mock motion/react to avoid AnimatePresence issues in jsdom
vi.mock('motion/react', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({
      children,
      className,
      ...rest
    }: React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>) => (
      <div className={className}>{children}</div>
    ),
  },
}));

// Import Layout after mocking motion/react
import { Layout } from '../src/app/Layout';

function renderWithRouter(initialRoute: string) {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePlaceholder />} />
          <Route path="checkin" element={<CheckInPlaceholder />} />
          <Route path="calendar" element={<CalendarPlaceholder />} />
          <Route path="learn" element={<LearnPlaceholder />} />
          <Route path="settings" element={<SettingsPlaceholder />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('Navigation routing (FNDN-06)', () => {
  it('renders Home placeholder at /', () => {
    renderWithRouter('/');
    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
  });

  it('renders Check-In placeholder at /checkin', () => {
    renderWithRouter('/checkin');
    expect(screen.getByRole('heading', { name: 'Check-In' })).toBeInTheDocument();
  });

  it('renders Calendar placeholder at /calendar', () => {
    renderWithRouter('/calendar');
    expect(screen.getByRole('heading', { name: 'Calendar' })).toBeInTheDocument();
  });

  it('renders Learn placeholder at /learn', () => {
    renderWithRouter('/learn');
    expect(screen.getByRole('heading', { name: 'Learn' })).toBeInTheDocument();
  });

  it('renders Settings placeholder at /settings', () => {
    renderWithRouter('/settings');
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
  });

  it('renders bottom navigation with all 5 tab labels', () => {
    renderWithRouter('/');
    const nav = document.querySelector('nav');
    expect(nav).toBeInTheDocument();
    expect(screen.getByText('Check-In')).toBeInTheDocument();
    expect(screen.getByText('Calendar')).toBeInTheDocument();
    expect(screen.getByText('Learn')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });
});
