interface RangeSelectorProps {
  value: number;
  onChange: (days: number) => void;
}

const options = [7, 14, 30] as const;

export function RangeSelector({ value, onChange }: RangeSelectorProps) {
  return (
    <div className="flex justify-end">
      <div className="inline-flex rounded-full bg-mist-sage/30 p-[2px]">
        {options.map((days) => (
          <button
            key={days}
            type="button"
            onClick={() => onChange(days)}
            className={`rounded-full px-3 font-body text-[13px] transition-colors ${
              value === days
                ? 'bg-harbor-blue text-white'
                : 'text-muted-slate'
            }`}
            style={{ height: 32 }}
          >
            {days} days
          </button>
        ))}
      </div>
    </div>
  );
}
