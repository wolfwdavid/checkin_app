interface ViewToggleProps {
  value: 'calendar' | 'trends';
  onChange: (value: 'calendar' | 'trends') => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div className="flex rounded-full bg-mist-sage/30 p-[2px]">
      <button
        type="button"
        onClick={() => onChange('calendar')}
        className={`flex-1 rounded-full py-2 text-center font-body text-base transition-colors ${
          value === 'calendar'
            ? 'bg-harbor-blue text-white'
            : 'bg-soft-paper text-muted-slate'
        }`}
        style={{ height: 36 }}
      >
        Calendar
      </button>
      <button
        type="button"
        onClick={() => onChange('trends')}
        className={`flex-1 rounded-full py-2 text-center font-body text-base transition-colors ${
          value === 'trends'
            ? 'bg-harbor-blue text-white'
            : 'bg-soft-paper text-muted-slate'
        }`}
        style={{ height: 36 }}
      >
        Trends
      </button>
    </div>
  );
}
