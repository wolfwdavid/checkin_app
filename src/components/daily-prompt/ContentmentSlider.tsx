interface ContentmentSliderProps {
  value: number | null;
  onChange: (level: number) => void;
}

const labels = ['Not great', '', '', '', 'Really well'];

export function ContentmentSlider({ value, onChange }: ContentmentSliderProps) {
  return (
    <div className="flex flex-col gap-3 py-2">
      <div role="radiogroup" aria-label="Contentment level" className="flex items-center justify-between px-2">
        {[1, 2, 3, 4, 5].map((level) => {
          const isSelected = value === level;
          const isBeforeSelected = value !== null && level <= value;
          return (
            <div key={level} className="relative flex flex-col items-center" style={{ flex: 1 }}>
              {/* Track segment before this circle */}
              {level > 1 && (
                <div
                  className="absolute top-1/2 right-1/2 h-[3px] w-full -translate-y-1/2"
                  style={{
                    backgroundColor: isBeforeSelected ? '#3E6178' : '#E8EEE9',
                  }}
                />
              )}
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Contentment level ${level}`}
                onClick={() => onChange(level)}
                className="relative z-10 rounded-full transition-all"
                style={{
                  width: isSelected ? 24 : 20,
                  height: isSelected ? 24 : 20,
                  backgroundColor: isSelected ? '#D9C9A3' : '#E8EEE9',
                  border: isSelected ? '2px solid #3E6178' : '2px solid transparent',
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between px-2">
        <span className="font-body text-[13px] text-muted-slate">Not great</span>
        <span className="font-body text-[13px] text-muted-slate">Really well</span>
      </div>
    </div>
  );
}
