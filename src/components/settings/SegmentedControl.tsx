interface SegmentedControlProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onChange: (value: string) => void;
}

export function SegmentedControl({ label, options, selected, onChange }: SegmentedControlProps) {
  return (
    <div className="py-3">
      <span className="text-[13px] text-muted-slate mb-2 block">{label}</span>
      <div className="flex bg-soft-paper rounded-full h-9 p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`flex-1 rounded-full text-[13px] font-body transition-colors duration-200 ${
              selected === option.value
                ? 'bg-harbor-blue text-white'
                : 'bg-transparent text-muted-slate'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
