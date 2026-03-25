import { useState } from 'react';

interface ChipSelectorProps {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  allowOther?: boolean;
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  optional?: boolean;
}

export function ChipSelector({
  options,
  selected,
  onToggle,
  allowOther = false,
  otherValue = '',
  onOtherChange,
  optional = false,
}: ChipSelectorProps) {
  const [otherActive, setOtherActive] = useState(false);

  const handleOtherToggle = () => {
    setOtherActive((prev) => !prev);
    if (otherActive && onOtherChange) {
      onOtherChange('');
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={`rounded-full px-4 py-2 text-sm font-body transition-colors ${
                isSelected
                  ? 'bg-harbor-blue text-white'
                  : 'bg-white text-ink-slate border border-mist-sage'
              }`}
            >
              {option}
            </button>
          );
        })}
        {allowOther && (
          <button
            type="button"
            onClick={handleOtherToggle}
            className={`rounded-full px-4 py-2 text-sm font-body transition-colors ${
              otherActive
                ? 'bg-harbor-blue text-white'
                : 'bg-white text-ink-slate border border-mist-sage'
            }`}
          >
            Other
          </button>
        )}
      </div>
      {allowOther && otherActive && (
        <input
          type="text"
          value={otherValue}
          onChange={(e) => onOtherChange?.(e.target.value)}
          placeholder="Type your own..."
          className="w-full rounded-lg border border-mist-sage px-4 py-2 text-sm font-body text-ink-slate placeholder:text-muted-slate focus:border-harbor-blue focus:outline-none"
        />
      )}
      {optional && (
        <p className="text-xs text-muted-slate text-center">
          You can skip this step
        </p>
      )}
    </div>
  );
}
