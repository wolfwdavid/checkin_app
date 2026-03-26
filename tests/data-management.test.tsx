// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

// Mock database
vi.mock('../src/db/database', () => ({
  db: {
    delete: vi.fn(() => Promise.resolve()),
    open: vi.fn(() => Promise.resolve()),
  },
}));

// Mock data-export module
vi.mock('../src/lib/data-export', () => ({
  exportAsJSON: vi.fn(() => Promise.resolve()),
  exportAsCSV: vi.fn(() => Promise.resolve()),
}));

// Mock motion/react
vi.mock('motion/react', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
  },
}));

import { DataManagement } from '../src/components/settings/DataManagement';

describe('DataManagement', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders export buttons', () => {
    render(<DataManagement />);
    expect(screen.getByText('Export as JSON')).toBeInTheDocument();
    expect(screen.getByText('Export as CSV')).toBeInTheDocument();
  });

  it('renders delete button', () => {
    render(<DataManagement />);
    expect(screen.getByText('Delete all my data')).toBeInTheDocument();
  });

  it('delete button shows confirmation modal', async () => {
    render(<DataManagement />);
    const deleteButton = screen.getByText('Delete all my data');
    fireEvent.click(deleteButton);
    expect(screen.getByText('Delete all data?')).toBeInTheDocument();
    expect(screen.getByText('Yes, delete everything')).toBeInTheDocument();
    expect(screen.getByText('Keep my data')).toBeInTheDocument();
  });

  it('keep my data button closes modal', async () => {
    render(<DataManagement />);
    fireEvent.click(screen.getByText('Delete all my data'));
    expect(screen.getByText('Delete all data?')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Keep my data'));
    expect(screen.queryByText('Delete all data?')).not.toBeInTheDocument();
  });

  it('export buttons have correct aria labels', () => {
    render(<DataManagement />);
    expect(screen.getByLabelText('Export all data as JSON file')).toBeInTheDocument();
    expect(screen.getByLabelText('Export all data as CSV file')).toBeInTheDocument();
  });

  it('confirmation modal has alertdialog role', () => {
    render(<DataManagement />);
    fireEvent.click(screen.getByText('Delete all my data'));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
  });
});
