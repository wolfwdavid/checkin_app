import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday as checkIsToday,
  isFuture as checkIsFuture,
  format,
} from 'date-fns';
import type { CheckIn, ContentmentLog } from '../../db/database';
import { CalendarDayCell } from './CalendarDayCell';

interface CalendarGridProps {
  year: number;
  month: number;
  checkIns: CheckIn[];
  contentment: ContentmentLog[];
  selectedDate: string | null;
  onSelectDate: (date: Date) => void;
}

const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function CalendarGrid({
  year,
  month,
  checkIns,
  contentment,
  selectedDate,
  onSelectDate,
}: CalendarGridProps) {
  const monthStart = startOfMonth(new Date(year, month));
  const monthEnd = endOfMonth(new Date(year, month));
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    <div>
      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_HEADERS.map((label) => (
          <div
            key={label}
            className="text-center font-body text-[13px] text-muted-slate py-1"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayCheckIns = checkIns.filter((c) => c.date === dateStr);
          const dayContentment = contentment.filter((c) => c.date === dateStr);

          return (
            <CalendarDayCell
              key={dateStr}
              date={day}
              isCurrentMonth={isSameMonth(day, monthStart)}
              isToday={checkIsToday(day)}
              isFuture={checkIsFuture(day)}
              isSelected={selectedDate === dateStr}
              checkIns={dayCheckIns}
              contentment={dayContentment}
              onSelect={onSelectDate}
            />
          );
        })}
      </div>
    </div>
  );
}
