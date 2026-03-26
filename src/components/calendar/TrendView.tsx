import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { format, subDays, parseISO } from 'date-fns';
import { useContentmentTrend, useCheckInFrequency } from '../../hooks/useCheckInData';
import { SummaryStats } from './SummaryStats';

interface TrendViewProps {
  rangeDays: number;
}

function generateDateRange(days: number): string[] {
  return Array.from({ length: days }, (_, i) =>
    format(subDays(new Date(), days - 1 - i), 'yyyy-MM-dd'),
  );
}

const prefersReducedMotion =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

export function TrendView({ rangeDays }: TrendViewProps) {
  const contentmentLogs = useContentmentTrend(rangeDays);
  const checkIns = useCheckInFrequency(rangeDays);

  const dateRange = useMemo(() => generateDateRange(rangeDays), [rangeDays]);

  const contentmentData = useMemo(() => {
    if (!contentmentLogs) return [];
    return dateRange.map((date) => {
      const log = contentmentLogs.find((l) => l.date === date);
      return {
        date: format(parseISO(date), 'd'),
        level: log?.level ?? null,
      };
    });
  }, [contentmentLogs, dateRange]);

  const frequencyData = useMemo(() => {
    if (!checkIns) return [];
    return dateRange.map((date) => {
      const count = checkIns.filter((c) => c.date === date).length;
      return {
        date: format(parseISO(date), 'd'),
        count,
      };
    });
  }, [checkIns, dateRange]);

  // Summary stats
  const checkInsThisWeek = useMemo(() => {
    if (!checkIns) return 0;
    const weekAgo = format(subDays(new Date(), 6), 'yyyy-MM-dd');
    return checkIns.filter((c) => c.date >= weekAgo).length;
  }, [checkIns]);

  const averageContentment = useMemo(() => {
    if (!contentmentLogs || contentmentLogs.length === 0) return null;
    const sum = contentmentLogs.reduce((acc, l) => acc + l.level, 0);
    return sum / contentmentLogs.length;
  }, [contentmentLogs]);

  const hasData =
    (contentmentLogs && contentmentLogs.length > 0) ||
    (checkIns && checkIns.length > 0);

  if (contentmentLogs === undefined || checkIns === undefined) {
    return null; // loading
  }

  if (!hasData) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <h2 className="font-display text-xl font-semibold text-ink-slate mb-2">
          Your story is just beginning
        </h2>
        <p className="font-body text-base text-muted-slate">
          After a few check-ins, you will see your contentment and activity here
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Contentment chart */}
      <div>
        <p className="font-body text-[13px] text-muted-slate uppercase tracking-wide mb-2">
          Contentment
        </p>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={contentmentData}>
              <defs>
                <linearGradient id="contentmentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3E6178" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#3E6178" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                horizontal
                vertical={false}
                stroke="#E8EEE9"
                strokeOpacity={0.4}
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 13, fill: '#5E6A73' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[1, 5]}
                ticks={[1, 2, 3, 4, 5]}
                tick={{ fontSize: 13, fill: '#5E6A73' }}
                axisLine={false}
                tickLine={false}
                width={24}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E8EEE9',
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              <Area
                type="monotoneX"
                dataKey="level"
                stroke="#3E6178"
                strokeWidth={2}
                fill="url(#contentmentGradient)"
                connectNulls={false}
                dot={{ r: 4, fill: '#3E6178' }}
                activeDot={{ r: 6, fill: '#3E6178', stroke: '#fff', strokeWidth: 2 }}
                isAnimationActive={!prefersReducedMotion}
                animationDuration={400}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Frequency bar chart */}
      <div>
        <p className="font-body text-[13px] text-muted-slate uppercase tracking-wide mb-2">
          Activity
        </p>
        <div className="h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={frequencyData}>
              <CartesianGrid
                horizontal
                vertical={false}
                stroke="#E8EEE9"
                strokeOpacity={0.4}
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 13, fill: '#5E6A73' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 13, fill: '#5E6A73' }}
                axisLine={false}
                tickLine={false}
                width={24}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E8EEE9',
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              <Bar
                dataKey="count"
                fill="#7B9485"
                radius={[4, 4, 0, 0]}
                isAnimationActive={!prefersReducedMotion}
                animationDuration={400}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary stats */}
      <SummaryStats
        checkInsThisWeek={checkInsThisWeek}
        averageContentment={averageContentment}
      />
    </div>
  );
}
