import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { useMonthCheckIns, useMonthContentment } from '../hooks/useCheckInData';
import { getRandomQuote } from '../content/wisdom-quotes';
import { CalendarGrid } from '../components/calendar/CalendarGrid';
import { CalendarLegend } from '../components/calendar/CalendarLegend';
import { DayDetailDrawer } from '../components/calendar/DayDetailDrawer';
import { ViewToggle } from '../components/calendar/ViewToggle';
import { TrendView } from '../components/calendar/TrendView';
import { RangeSelector } from '../components/calendar/RangeSelector';

type ViewMode = 'calendar' | 'trends';

export function CalendarScreen() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('calendar');
  const [rangeDays, setRangeDays] = useState(7);
  const [navDirection, setNavDirection] = useState(0);

  const checkIns = useMonthCheckIns(year, month);
  const contentment = useMonthContentment(year, month);

  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  const wisdomQuote = useMemo(() => getRandomQuote(), []);

  // Determine if calendar is globally empty (no data at all for any month)
  // For the prototype, we check the current month view -- if no data, show empty state
  const isEmpty = checkIns !== undefined && contentment !== undefined
    && checkIns.length === 0 && contentment.length === 0;

  const goToPrevMonth = () => {
    setNavDirection(-1);
    if (month === 0) {
      setYear(year - 1);
      setMonth(11);
    } else {
      setMonth(month - 1);
    }
  };

  const goToNextMonth = () => {
    if (isCurrentMonth) return;
    setNavDirection(1);
    if (month === 11) {
      setYear(year + 1);
      setMonth(0);
    } else {
      setMonth(month + 1);
    }
  };

  const handleSelectDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    setSelectedDate(dateStr);
  };

  const monthYearLabel = format(new Date(year, month), 'MMMM yyyy');

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Screen title */}
      <h1 className="font-display text-[26px] font-semibold text-ink-slate mb-4">
        {viewMode === 'calendar' ? 'Your Journey' : 'Your Trends'}
      </h1>

      {/* View toggle */}
      <div className="mb-4">
        <ViewToggle value={viewMode} onChange={setViewMode} />
      </div>

      {viewMode === 'calendar' && (
        <>
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={goToPrevMonth}
              aria-label="Previous month"
              className="p-1 text-harbor-blue"
            >
              <ChevronLeft size={24} />
            </button>

            <AnimatePresence mode="wait">
              <motion.h2
                key={`${year}-${month}`}
                initial={{ x: navDirection * 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: navDirection * -30, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                className="font-display text-[26px] font-semibold text-ink-slate"
              >
                {monthYearLabel}
              </motion.h2>
            </AnimatePresence>

            <button
              type="button"
              onClick={goToNextMonth}
              disabled={isCurrentMonth}
              aria-label="Next month"
              className={`p-1 ${
                isCurrentMonth ? 'text-muted-slate/30 cursor-not-allowed' : 'text-harbor-blue'
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {isEmpty ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <p className="font-display text-xl font-semibold text-ink-slate mb-2">
                &ldquo;{wisdomQuote.text}&rdquo;
              </p>
              <p className="font-body text-[13px] text-muted-slate mb-6">
                -- {wisdomQuote.source}
              </p>
              <p className="font-body text-base text-muted-slate mb-6">
                Start your first check-in whenever you are ready
              </p>
              <Link
                to="/checkin"
                className="px-6 py-3 bg-harbor-blue text-white rounded-full font-body text-base"
              >
                Begin a check-in
              </Link>
            </div>
          ) : (
            <>
              <CalendarGrid
                year={year}
                month={month}
                checkIns={checkIns ?? []}
                contentment={contentment ?? []}
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
              />
              <CalendarLegend />
            </>
          )}
        </>
      )}

      {viewMode === 'trends' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="trends"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="flex flex-col gap-4"
          >
            <RangeSelector value={rangeDays} onChange={setRangeDays} />
            <TrendView rangeDays={rangeDays} />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Day detail drawer */}
      {selectedDate && (
        <DayDetailDrawer
          isOpen={selectedDate !== null}
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
}
