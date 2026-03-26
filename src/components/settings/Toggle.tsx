interface ToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ label, description, checked, onChange, disabled }: ToggleProps) {
  return (
    <div
      className={`flex items-center justify-between min-h-[48px] py-3 ${disabled ? 'opacity-50' : ''}`}
    >
      <div className="flex-1 pr-3">
        <span className="font-body text-base text-ink-slate">{label}</span>
        {description && (
          <p className="text-[13px] text-muted-slate mt-0.5">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out ${
          checked ? 'bg-harbor-blue' : 'bg-muted-slate/30'
        } ${disabled ? 'cursor-not-allowed' : ''}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          } top-0.5 relative`}
          style={{ top: '2px' }}
        />
      </button>
    </div>
  );
}
