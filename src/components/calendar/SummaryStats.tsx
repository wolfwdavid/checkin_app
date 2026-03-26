interface SummaryStatsProps {
  checkInsThisWeek: number;
  averageContentment: number | null;
}

export function SummaryStats({ checkInsThisWeek, averageContentment }: SummaryStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-card bg-white p-4 shadow-card">
        <p className="font-display text-[20px] font-semibold text-ink-slate">
          {checkInsThisWeek}
        </p>
        <p className="font-body text-[13px] text-muted-slate">
          check-ins this week
        </p>
      </div>
      <div className="rounded-card bg-white p-4 shadow-card">
        <p className="font-display text-[20px] font-semibold text-ink-slate">
          {averageContentment !== null ? averageContentment.toFixed(1) : '--'}
        </p>
        <p className="font-body text-[13px] text-muted-slate">
          average contentment
        </p>
      </div>
    </div>
  );
}
