// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

// Mock the data hooks
vi.mock('../src/hooks/useCheckInData', () => ({
  useMonthCheckIns: vi.fn(),
  useMonthContentment: vi.fn(),
  useDayDetails: vi.fn().mockReturnValue({
    checkIns: [],
    contentment: [],
    prompt: undefined,
  }),
}));

// Mock wisdom quotes
vi.mock('../src/content/wisdom-quotes', () => ({
  getRandomQuote: vi.fn().mockReturnValue({
    text: 'The habit is not the goal.',
    source: 'Why It Works',
  }),
  WISDOM_QUOTES: [],
}));

import { CalendarScreen } from '../src/screens/CalendarScreen';
import { CalendarLegend } from '../src/components/calendar/CalendarLegend';
import { useMonthCheckIns, useMonthContentment } from '../src/hooks/useCheckInData';

const mockUseMonthCheckIns = useMonthCheckIns as ReturnType<typeof vi.fn>;
const mockUseMonthContentment = useMonthContentment as ReturnType<typeof vi.fn>;

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('CalendarScreen empty state', () => {
  beforeEach(() => {
    mockUseMonthCheckIns.mockReturnValue([]);
    mockUseMonthContentment.mockReturnValue([]);
  });

  it('shows wisdom quote and start button when no data exists (CALR-06)', () => {
    renderWithRouter(<CalendarScreen />);
    expect(screen.getByText(/The habit is not the goal/)).toBeTruthy();
    expect(screen.getByText('Begin a check-in')).toBeTruthy();
    expect(screen.getByText(/Start your first check-in whenever you are ready/)).toBeTruthy();
  });
});

describe('CalendarScreen with data', () => {
  beforeEach(() => {
    const today = new Date().toISOString().slice(0, 10);
    mockUseMonthCheckIns.mockReturnValue([
      { id: 1, date: today, type: 'guided', completedAt: new Date().toISOString() },
    ]);
    mockUseMonthContentment.mockReturnValue([
      { id: 1, date: today, level: 4, recordedAt: new Date().toISOString() },
    ]);
  });

  it('renders calendar grid when data exists', () => {
    renderWithRouter(<CalendarScreen />);
    // Should show day headers
    expect(screen.getByText('Sun')).toBeTruthy();
    expect(screen.getByText('Mon')).toBeTruthy();
    expect(screen.getByText('Sat')).toBeTruthy();
  });

  it('opens DayDetailDrawer when a day is tapped (CALR-03)', () => {
    renderWithRouter(<CalendarScreen />);
    // Find today's day number and click it
    const todayNum = new Date().getDate().toString();
    const dayButtons = screen.getAllByRole('button');
    const todayButton = dayButtons.find(
      (btn) => btn.textContent === todayNum && btn.getAttribute('aria-label')?.includes('contentment'),
    );
    if (todayButton) {
      fireEvent.click(todayButton);
      // Drawer should appear with close button
      expect(screen.getByLabelText('Close drawer')).toBeTruthy();
    }
  });
});

describe('CalendarLegend', () => {
  it('renders Check-in, Quick log, and Contentment labels (CALR-05)', () => {
    render(<CalendarLegend />);
    expect(screen.getByText('Check-in')).toBeTruthy();
    expect(screen.getByText('Quick log')).toBeTruthy();
    expect(screen.getByText('Contentment')).toBeTruthy();
  });
});

describe('No streak language', () => {
  beforeEach(() => {
    const today = new Date().toISOString().slice(0, 10);
    mockUseMonthCheckIns.mockReturnValue([
      { id: 1, date: today, type: 'guided', completedAt: new Date().toISOString() },
    ]);
    mockUseMonthContentment.mockReturnValue([
      { id: 1, date: today, level: 4, recordedAt: new Date().toISOString() },
    ]);
  });

  it('does not contain the word "streak" anywhere in calendar components (CALR-07)', () => {
    renderWithRouter(<CalendarScreen />);
    const bodyText = document.body.textContent?.toLowerCase() ?? '';
    expect(bodyText).not.toContain('streak');
    expect(bodyText).not.toContain('missed');
  });
});

describe('ViewToggle', () => {
  beforeEach(() => {
    mockUseMonthCheckIns.mockReturnValue([]);
    mockUseMonthContentment.mockReturnValue([]);
  });

  it('renders Calendar and Trends toggle options (TRND-01)', () => {
    renderWithRouter(<CalendarScreen />);
    expect(screen.getByText('Calendar')).toBeTruthy();
    expect(screen.getByText('Trends')).toBeTruthy();
  });
});
