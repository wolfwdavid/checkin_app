interface ProgressBarProps {
  total: number;
  current: number;
}

export function ProgressBar({ total, current }: ProgressBarProps) {
  return (
    <div className="relative flex items-center justify-between px-2 py-4">
      {/* Background line */}
      <div className="absolute left-2 right-2 top-1/2 h-0.5 -translate-y-1/2 bg-mist-sage" />
      {/* Completed line overlay */}
      <div
        className="absolute left-2 top-1/2 h-0.5 -translate-y-1/2 bg-harbor-blue transition-all duration-300"
        style={{
          width:
            total > 1
              ? `${(Math.min(current, total - 1) / (total - 1)) * 100}%`
              : '0%',
        }}
      />
      {/* Dots */}
      {Array.from({ length: total }, (_, i) => {
        const isCompleted = i < current;
        const isCurrent = i === current;
        return (
          <div
            key={i}
            className={`relative z-10 rounded-full transition-all duration-300 ${
              isCurrent
                ? 'h-3 w-3 bg-harbor-blue ring-2 ring-harbor-blue/30'
                : isCompleted
                  ? 'h-2 w-2 bg-harbor-blue'
                  : 'h-2 w-2 bg-mist-sage'
            }`}
          />
        );
      })}
    </div>
  );
}
