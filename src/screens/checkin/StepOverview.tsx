import { useNavigate } from 'react-router';
import { METHOD_STEPS, type Step } from '../../content/method-steps';
import {
  DoorClosed,
  HandHeart,
  Wind,
  Sparkles,
  Heart,
  Lightbulb,
  ArrowRightCircle,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  'door-closed': DoorClosed,
  'hand-heart': HandHeart,
  wind: Wind,
  sparkles: Sparkles,
  heart: Heart,
  lightbulb: Lightbulb,
  'arrow-right-circle': ArrowRightCircle,
};

function StepCard({ step }: { step: Step }) {
  const Icon = ICON_MAP[step.iconKey];

  return (
    <div className="rounded-card bg-white shadow-card p-4 flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-harbor-blue text-white flex items-center justify-center font-heading text-sm shrink-0">
        {step.letter}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-harbor-blue shrink-0" />}
          <span className="font-heading text-base text-ink-slate">{step.name}</span>
        </div>
        <p className="font-body text-sm text-muted-slate mt-0.5">{step.headline}</p>
      </div>
    </div>
  );
}

export function StepOverview() {
  const navigate = useNavigate();

  return (
    <div className="px-5 py-6 flex flex-col gap-4">
      <h1 className="font-heading text-2xl text-harbor-blue text-center">
        The 7 Steps
      </h1>
      <p className="font-body text-sm text-muted-slate text-center">
        A quick look at each step before you begin
      </p>

      <div className="flex flex-col gap-3 mt-2">
        {METHOD_STEPS.map((step) => (
          <StepCard key={step.id} step={step} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/checkin/guided')}
        className="mt-4 w-full rounded-card bg-harbor-blue text-white py-3 font-heading text-base hover:bg-harbor-blue/90 transition-colors"
      >
        Begin Check-In
      </button>
    </div>
  );
}
