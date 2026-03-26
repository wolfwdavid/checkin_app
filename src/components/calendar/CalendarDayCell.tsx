import { format, isSameDay } from 'date-fns';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import type { CheckIn, ContentmentLog } from '../../db/database';

interface CalendarDayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isFuture: boolean;
  isSelected: boolean;
  checkIns: CheckIn[];
  contentment: ContentmentLog[];
  onSelect: (date: Date) => void;
}

export function CalendarDayCell({
  date,
  isCurrentMonth,
  isToday,
  isFuture,
  isSelected,
  checkIns,
  contentment,
  onSelect,
}: CalendarDayCellProps) {
  const dayNumber = date.getDate();
  const hasGuidedCheckIn = checkIns.some((c) => c.type === 'guided');
  const hasQuickLog = checkIns.some((c) => c.type === 'quick-log');
  const hasCheckIn = checkIns.length > 0;
  const hasContentment = contentment.length > 0;

  const buildAriaLabel = () => {
    const parts = [format(date, 'MMMM d')];
    if (hasGuidedCheckIn) parts.push('guided check-in');
    else if (hasQuickLog) parts.push('quick log');
    if (hasContentment) {
      const latest = contentment[contentment.length - 1];
      parts.push(`contentment ${latest.level}`);
    }
    return parts.join(', ');
  };

  if (isFuture) {
    return (
      <div
        className="relative flex flex-col items-center justify-start pt-1 min-h-[40px] min-w-[40px]"
        aria-disabled="true"
        style={{ pointerEvents: 'none' }}
      >
        <span className="font-body text-base text-muted-slate/50">{dayNumber}</span>
      </div>
    );
  }

  return (
    <motion.button
      type="button"
      role="button"
      aria-label={buildAriaLabel()}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.1 }}
      onClick={() => onSelect(date)}
      className={`relative flex flex-col items-center justify-start pt-1 min-h-[40px] min-w-[40px] rounded-lg ${
        isSelected ? 'ring-2 ring-sand-gold' : ''
      } ${isToday ? 'bg-mist-sage' : ''} ${
        !isCurrentMonth ? 'opacity-40' : ''
      }`}
    >
      <span className="font-body text-base text-ink-slate">{dayNumber}</span>
      {/* Markers */}
      <div className="absolute bottom-0.5 flex flex-col items-center gap-[2px]">
        {hasCheckIn && (
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              hasGuidedCheckIn
                ? 'bg-harbor-blue'
                : 'border-[1.5px] border-harbor-blue bg-transparent'
            }`}
          />
        )}
        {hasContentment && (
          <Heart
            size={8}
            className="text-sand-gold fill-sand-gold"
          />
        )}
      </div>
    </motion.button>
  );
}
