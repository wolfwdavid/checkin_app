import { WHEN_TO_USE } from '../../content/learn-content';

export function WhenToUseChips() {
  return (
    <div className="flex flex-wrap gap-2">
      {WHEN_TO_USE.map((label) => (
        <span
          key={label}
          className="rounded-full bg-mist-sage px-4 py-2 font-body text-[13px] text-ink-slate"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
