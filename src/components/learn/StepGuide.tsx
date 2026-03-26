import { METHOD_STEPS } from '../../content/method-steps';

export function StepGuide() {
  return (
    <div className="divide-y divide-mist-sage">
      {METHOD_STEPS.map((step) => (
        <div
          key={step.id}
          data-testid={`step-${step.id}`}
          className="flex gap-4 py-4"
        >
          {/* Letter circle */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand-gold">
            <span className="font-heading text-base font-semibold text-harbor-blue">
              {step.letter}
            </span>
          </div>

          {/* Step content */}
          <div className="min-w-0">
            <p className="font-body text-base text-ink-slate">{step.name}</p>
            <p className="font-body text-[13px] italic text-muted-slate">
              {step.headline}
            </p>
            <p className="mt-1 font-body text-base leading-relaxed text-muted-slate">
              {step.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
