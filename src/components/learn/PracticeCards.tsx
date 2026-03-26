import { HeartPulse, Repeat, Activity } from 'lucide-react';
import { WHY_PRACTICE_HELPS } from '../../content/learn-content';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'heart-pulse': HeartPulse,
  repeat: Repeat,
  activity: Activity,
};

export function PracticeCards() {
  return (
    <div className="space-y-4">
      {WHY_PRACTICE_HELPS.map((card) => {
        const Icon = iconMap[card.iconKey];
        return (
          <div
            key={card.title}
            className="rounded-card bg-white p-5 shadow-card"
          >
            {Icon && (
              <Icon size={24} className="mb-2 text-sage-stone" />
            )}
            <h3 className="font-heading text-xl font-semibold text-ink-slate">
              {card.title}
            </h3>
            <p className="mt-1 font-body text-base leading-relaxed text-muted-slate">
              {card.body}
            </p>
          </div>
        );
      })}
    </div>
  );
}
