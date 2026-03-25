/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const mockNavigate = vi.fn();
vi.mock('react-router', () => ({
  useNavigate: () => mockNavigate,
}));

import { StepOverview } from '../src/screens/checkin/StepOverview';

describe('StepOverview', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('renders all 7 step names', () => {
    render(<StepOverview />);
    const stepNames = ['Close', 'Honor', 'Exhale', 'Create', 'Kindness', 'Insight', 'New'];
    for (const name of stepNames) {
      expect(screen.getByText(name)).toBeTruthy();
    }
  });

  it('renders "Begin Check-In" button', () => {
    render(<StepOverview />);
    expect(screen.getByText('Begin Check-In')).toBeTruthy();
  });

  it('navigates to /checkin/guided when Begin is clicked', () => {
    render(<StepOverview />);
    fireEvent.click(screen.getByText('Begin Check-In'));
    expect(mockNavigate).toHaveBeenCalledWith('/checkin/guided');
  });
});
