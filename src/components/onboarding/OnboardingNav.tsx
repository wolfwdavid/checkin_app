import { ChevronLeft } from 'lucide-react';

interface OnboardingNavProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  showBack: boolean;
  nextLabel?: string;
}

export function OnboardingNav({
  onNext,
  onBack,
  onSkip,
  showBack,
  nextLabel = 'Continue',
}: OnboardingNavProps) {
  return (
    <div
      className="px-6 pb-6"
      style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mb-3 flex justify-end">
        <button
          onClick={onSkip}
          className="font-body text-sm text-muted-slate underline"
        >
          Skip
        </button>
      </div>
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className={`flex items-center gap-1 font-body text-muted-slate ${
            !showBack ? 'pointer-events-none opacity-0' : ''
          }`}
          aria-hidden={!showBack}
          tabIndex={showBack ? 0 : -1}
        >
          <ChevronLeft size={18} />
          <span>Back</span>
        </button>
        <button
          onClick={onNext}
          className="rounded-button bg-harbor-blue px-6 py-3 font-body font-medium text-white"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
}
