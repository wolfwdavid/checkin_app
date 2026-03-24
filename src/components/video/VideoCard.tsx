import { useState } from 'react';
import { Play } from 'lucide-react';
import { VideoModal } from './VideoModal';

interface VideoCardProps {
  variant: 'card' | 'button';
  videoId: string;
  title?: string;
  duration?: string;
}

export function VideoCard({ variant, videoId, title, duration }: VideoCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (variant === 'button') {
    return (
      <>
        <button
          onClick={() => setIsOpen(true)}
          className="font-body font-medium text-harbor-blue underline"
        >
          Watch the video
        </button>
        <VideoModal isOpen={isOpen} onClose={() => setIsOpen(false)} videoId={videoId} />
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full overflow-hidden rounded-card bg-white text-left shadow-card"
      >
        <div className="relative aspect-video">
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={title || 'Watch Simone explain the method'}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
              <Play size={24} className="ml-1 text-harbor-blue" />
            </div>
          </div>
          {duration && (
            <span className="absolute bottom-2 right-2 rounded bg-ink-slate/80 px-2 py-0.5 text-xs text-white">
              {duration}
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="font-body text-sm text-muted-slate">
            {title || 'Watch Simone explain the method'}
          </p>
        </div>
      </button>
      <VideoModal isOpen={isOpen} onClose={() => setIsOpen(false)} videoId={videoId} />
    </>
  );
}
