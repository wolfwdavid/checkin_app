import { formatDistanceToNow } from 'date-fns';
import type { CheckIn } from '../../db/database';

interface LastProcessCardProps {
  lastCheckIn: CheckIn | undefined;
}

export function LastProcessCard({ lastCheckIn }: LastProcessCardProps) {
  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <p className="mb-2 font-heading text-sm text-harbor-blue">
        Last Check-In
      </p>
      {lastCheckIn ? (
        <div>
          <p className="text-sm text-ink-slate">
            {formatDistanceToNow(new Date(lastCheckIn.completedAt), {
              addSuffix: true,
            })}
          </p>
          <p className="mt-1 text-xs text-muted-slate">
            {lastCheckIn.type === 'guided' ? 'Guided' : 'Quick Log'}
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted-slate">
          You haven&apos;t checked in yet &mdash; no rush!
        </p>
      )}
    </div>
  );
}
