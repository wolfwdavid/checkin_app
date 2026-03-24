// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

// Mock react-lite-youtube-embed to avoid actual iframe loading
vi.mock('react-lite-youtube-embed', () => ({
  default: ({ id, title }: { id: string; title: string }) => (
    <div data-testid="lite-youtube" data-id={id}>{title}</div>
  ),
}));

// Mock the CSS import
vi.mock('react-lite-youtube-embed/dist/LiteYouTubeEmbed.css', () => ({}));

import { VideoCard } from '../src/components/video/VideoCard';

describe('VideoCard', () => {
  const testVideoId = 'test123';

  it('card variant renders img with YouTube thumbnail URL containing videoId', () => {
    render(<VideoCard variant="card" videoId={testVideoId} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute(
      'src',
      expect.stringContaining(`i.ytimg.com/vi/${testVideoId}`)
    );
  });

  it('card variant shows duration text when duration prop given', () => {
    render(<VideoCard variant="card" videoId={testVideoId} duration="3:45" />);
    expect(screen.getByText('3:45')).toBeInTheDocument();
  });

  it('button variant renders "Watch the video" text', () => {
    render(<VideoCard variant="button" videoId={testVideoId} />);
    expect(screen.getByText('Watch the video')).toBeInTheDocument();
  });
});
