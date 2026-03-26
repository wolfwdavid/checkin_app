import { useState } from 'react';
import { X } from 'lucide-react';
import { useDailyPromptStore } from '../../stores/daily-prompt-store';

export function SkippedBanner() {
  const { skippedToday, open } = useDailyPromptStore();
  const [dismissed, setDismissed] = useState(false);

  if (!skippedToday || dismissed) return null;

  return (
    <div className="flex items-center justify-between rounded-card bg-mist-sage px-4 py-3 mb-4">
      <button
        type="button"
        onClick={open}
        className="font-body text-[13px] text-muted-slate"
      >
        Daily check-in skipped &mdash; tap to open
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss banner"
        className="ml-2 text-muted-slate"
      >
        <X size={16} />
      </button>
    </div>
  );
}
