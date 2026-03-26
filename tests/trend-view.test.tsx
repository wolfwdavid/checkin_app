// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

// Mock Recharts components (Recharts needs canvas/SVG in jsdom)
vi.mock('recharts', () => {
  const ResponsiveContainer = ({ children }: { children: React.ReactNode }) => (
    <div data-testid="responsive-container">{children}</div>
  );
  const AreaChart = ({ children, data }: { children: React.ReactNode; data: unknown[] }) => (
    <div data-testid="area-chart" data-count={data.length}>{children}</div>
  );
  const Area = (props: Record<string, unknown>) => (
    <div data-testid="area" data-type={props.type} data-datakey={props.dataKey} />
  );
  const BarChart = ({ children, data }: { children: React.ReactNode; data: unknown[] }) => (
    <div data-testid="bar-chart" data-count={data.length}>{children}</div>
  );
  const Bar = (props: Record<string, unknown>) => (
    <div data-testid="bar" data-fill={props.fill} data-datakey={props.dataKey} />
  );
  const XAxis = () => <div data-testid="x-axis" />;
  const YAxis = () => <div data-testid="y-axis" />;
  const CartesianGrid = () => <div data-testid="cartesian-grid" />;
  const Tooltip = () => <div data-testid="tooltip" />;

  return {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
  };
});

// Mock dexie-react-hooks
let mockContentmentData: unknown[] | undefined = undefined;
let mockCheckInData: unknown[] | undefined = undefined;

vi.mock('dexie-react-hooks', () => ({
  useLiveQuery: (fn: () => unknown, deps?: unknown[]) => {
    // Determine which table based on the function's behavior
    // We differentiate by returning the appropriate mock data
    const fnStr = fn.toString();
    if (fnStr.includes('contentmentLogs')) return mockContentmentData;
    if (fnStr.includes('checkIns')) return mockCheckInData;
    return undefined;
  },
}));

// Mock database
vi.mock('../src/db/database', () => {
  const toArray = vi.fn().mockResolvedValue([]);
  const aboveOrEqual = vi.fn().mockReturnValue({ toArray });

  return {
    db: {
      contentmentLogs: { where: vi.fn().mockReturnValue({ aboveOrEqual }) },
      checkIns: { where: vi.fn().mockReturnValue({ aboveOrEqual }) },
    },
  };
});

import { TrendView } from '../src/components/calendar/TrendView';
import { ViewToggle } from '../src/components/calendar/ViewToggle';
import { SummaryStats } from '../src/components/calendar/SummaryStats';

describe('TrendView', () => {
  beforeEach(() => {
    mockContentmentData = undefined;
    mockCheckInData = undefined;
  });

  it('renders contentment AreaChart when data exists', () => {
    mockContentmentData = [
      { date: '2026-03-25', level: 4, recordedAt: '2026-03-25T10:00:00Z' },
    ];
    mockCheckInData = [
      { date: '2026-03-25', type: 'guided', completedAt: '2026-03-25T10:00:00Z' },
    ];

    render(<TrendView rangeDays={7} />);
    expect(screen.getByTestId('area-chart')).toBeInTheDocument();
    expect(screen.getByText('Contentment')).toBeInTheDocument();
  });

  it('renders frequency BarChart when data exists', () => {
    mockContentmentData = [
      { date: '2026-03-25', level: 3, recordedAt: '2026-03-25T10:00:00Z' },
    ];
    mockCheckInData = [
      { date: '2026-03-25', type: 'quick-log', completedAt: '2026-03-25T10:00:00Z' },
    ];

    render(<TrendView rangeDays={7} />);
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();
    expect(screen.getByText('Activity')).toBeInTheDocument();
  });

  it('shows empty state when no data', () => {
    mockContentmentData = [];
    mockCheckInData = [];

    render(<TrendView rangeDays={7} />);
    expect(screen.getByText('Your story is just beginning')).toBeInTheDocument();
    expect(
      screen.getByText('After a few check-ins, you will see your contentment and activity here'),
    ).toBeInTheDocument();
  });

  it('displays summary stats with correct values', () => {
    mockContentmentData = [
      { date: '2026-03-25', level: 4, recordedAt: '2026-03-25T10:00:00Z' },
      { date: '2026-03-24', level: 2, recordedAt: '2026-03-24T10:00:00Z' },
    ];
    mockCheckInData = [
      { date: '2026-03-25', type: 'guided', completedAt: '2026-03-25T10:00:00Z' },
      { date: '2026-03-24', type: 'quick-log', completedAt: '2026-03-24T10:00:00Z' },
      { date: '2026-03-23', type: 'guided', completedAt: '2026-03-23T10:00:00Z' },
    ];

    render(<TrendView rangeDays={7} />);
    expect(screen.getByText('check-ins this week')).toBeInTheDocument();
    expect(screen.getByText('average contentment')).toBeInTheDocument();
  });
});

describe('ViewToggle', () => {
  it('renders Calendar and Trends options', () => {
    render(<ViewToggle value="calendar" onChange={() => {}} />);
    expect(screen.getByText('Calendar')).toBeInTheDocument();
    expect(screen.getByText('Trends')).toBeInTheDocument();
  });

  it('calls onChange with correct value on click', () => {
    const onChange = vi.fn();
    render(<ViewToggle value="calendar" onChange={onChange} />);
    fireEvent.click(screen.getByText('Trends'));
    expect(onChange).toHaveBeenCalledWith('trends');
  });
});

describe('SummaryStats', () => {
  it('displays check-ins this week count', () => {
    render(<SummaryStats checkInsThisWeek={5} averageContentment={3.5} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('check-ins this week')).toBeInTheDocument();
  });

  it('displays average contentment with one decimal', () => {
    render(<SummaryStats checkInsThisWeek={3} averageContentment={3.8} />);
    expect(screen.getByText('3.8')).toBeInTheDocument();
    expect(screen.getByText('average contentment')).toBeInTheDocument();
  });

  it('shows -- when no contentment data', () => {
    render(<SummaryStats checkInsThisWeek={0} averageContentment={null} />);
    expect(screen.getByText('--')).toBeInTheDocument();
  });
});
