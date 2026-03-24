// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

// Mock react-router
const mockNavigate = vi.fn();
vi.mock('react-router', () => ({
  useNavigate: () => mockNavigate,
  Navigate: ({ to }: { to: string }) => <div data-testid="navigate" data-to={to} />,
}));

// Mock react-lite-youtube-embed
vi.mock('react-lite-youtube-embed', () => ({
  default: ({ id, title }: { id: string; title: string }) => (
    <div data-testid="lite-youtube" data-id={id}>{title}</div>
  ),
}));
vi.mock('react-lite-youtube-embed/dist/LiteYouTubeEmbed.css', () => ({}));

// Mock motion/react to pass-through renders
vi.mock('motion/react', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: React.forwardRef(({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>, ref: React.Ref<HTMLDivElement>) => {
      // Filter out motion-specific props
      const htmlProps: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(props)) {
        if (['className', 'style', 'id', 'role', 'onClick', 'data-testid'].includes(key)) {
          htmlProps[key] = value;
        }
      }
      return <div ref={ref} {...htmlProps}>{children}</div>;
    }),
  },
}));

// Default mock store state
const mockState = {
  currentStep: 0,
  direction: 1,
  reminderTime: '08:00',
  reminderTone: 'gentle',
  goals: [] as string[],
  researchDataOptIn: false,
  next: vi.fn(),
  back: vi.fn(),
  setReminderTime: vi.fn(),
  setReminderTone: vi.fn(),
  toggleGoal: vi.fn(),
  setResearchDataOptIn: vi.fn(),
  completeOnboarding: vi.fn().mockResolvedValue(undefined),
  skipOnboarding: vi.fn().mockResolvedValue(undefined),
};

vi.mock('../src/stores/onboarding-store', () => ({
  useOnboardingStore: Object.assign(
    (selector?: (s: typeof mockState) => unknown) => selector ? selector(mockState) : mockState,
    {
      getState: () => mockState,
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    }
  ),
  ONBOARDING_DEFAULTS: {
    reminderTime: '08:00',
    reminderTone: 'gentle',
    goals: [],
    researchDataOptIn: false,
  },
}));

import { SplashScreen } from '../src/screens/onboarding/SplashScreen';
import { ValuePropCards } from '../src/screens/onboarding/ValuePropCards';
import { StepExplainer } from '../src/screens/onboarding/StepExplainer';
import { ReminderTimeSetup } from '../src/screens/onboarding/ReminderTimeSetup';
import { ReminderToneSetup } from '../src/screens/onboarding/ReminderToneSetup';
import { GoalSelection } from '../src/screens/onboarding/GoalSelection';
import { PrivacySetup } from '../src/screens/onboarding/PrivacySetup';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('SplashScreen', () => {
  it('renders headline, subheadline, and Get Started button', () => {
    render(<SplashScreen />);
    expect(screen.getByText('C.H.E.C.K.-I.N.')).toBeInTheDocument();
    expect(screen.getByText(/daily reset/i)).toBeInTheDocument();
    expect(screen.getByText('Get Started')).toBeInTheDocument();
  });
});

describe('ValuePropCards', () => {
  it('renders first card with "A simple daily reset" text', () => {
    render(<ValuePropCards />);
    expect(screen.getByText('A simple daily reset')).toBeInTheDocument();
  });
});

describe('StepExplainer', () => {
  it('renders all 7 step names from METHOD_STEPS', () => {
    render(<StepExplainer />);
    expect(screen.getByText('Close')).toBeInTheDocument();
    expect(screen.getByText('Honor')).toBeInTheDocument();
    expect(screen.getByText('Exhale')).toBeInTheDocument();
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Kindness')).toBeInTheDocument();
    expect(screen.getByText('Insight')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
  });
});

describe('ReminderTimeSetup', () => {
  it('renders 4 time option buttons', () => {
    render(<ReminderTimeSetup />);
    expect(screen.getByText('Morning')).toBeInTheDocument();
    expect(screen.getByText('Midday')).toBeInTheDocument();
    expect(screen.getByText('Evening')).toBeInTheDocument();
    expect(screen.getByText('Custom')).toBeInTheDocument();
  });
});

describe('ReminderToneSetup', () => {
  it('renders 4 tone options', () => {
    render(<ReminderToneSetup />);
    expect(screen.getByText('Gentle')).toBeInTheDocument();
    expect(screen.getByText('Practical')).toBeInTheDocument();
    expect(screen.getByText('Warm')).toBeInTheDocument();
    expect(screen.getByText('Minimal')).toBeInTheDocument();
  });
});

describe('GoalSelection', () => {
  it('renders all 5 goal texts', () => {
    render(<GoalSelection />);
    expect(screen.getByText('Build a daily reset habit')).toBeInTheDocument();
    expect(screen.getByText('Manage stress better')).toBeInTheDocument();
    expect(screen.getByText('Find more calm in my day')).toBeInTheDocument();
    expect(screen.getByText('Improve focus and clarity')).toBeInTheDocument();
    expect(screen.getByText('Be kinder to myself')).toBeInTheDocument();
  });
});

describe('PrivacySetup', () => {
  it('renders toggle and anonymous usage data text', () => {
    render(<PrivacySetup />);
    expect(screen.getByText(/anonymous usage data/i)).toBeInTheDocument();
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });
});
