import { format, subDays } from 'date-fns';
import type { CheckIn } from '../../db/database';

interface ActivityStripProps {
  checkIns: CheckIn[] | undefined;
}

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function ActivityStrip({ checkIns }: ActivityStripProps) {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(today, 6 - i);
    return {
      dateStr: format(date, 'yyyy-MM-dd'),
      label: DAY_LABELS[date.getDay()],
    };
  });

  const checkInDates = new Set(checkIns?.map((c) => c.date));

  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <p className="mb-3 font-heading text-sm text-harbor-blue">This Week</p>
      <div className="flex items-center justify-between gap-1">
        {days.map((day) => {
          const hasActivity = checkInDates.has(day.dateStr);
          return (
            <div key={day.dateStr} className="flex flex-col items-center gap-1">
              <div
                className={`h-3 w-3 rounded-full ${
                  hasActivity ? 'bg-harbor-blue' : 'bg-mist-sage'
                }`}
              />
              <span className="text-xs text-muted-slate">{day.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
