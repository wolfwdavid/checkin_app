import { type Step } from '../../content/method-steps';
import { type StepResponse } from '../../db/database';
import { ChipSelector } from '../../components/checkin/ChipSelector';
import {
  DoorClosed,
  HandHeart,
  Wind,
  Sparkles,
  Heart,
  Lightbulb,
  ArrowRightCircle,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  'door-closed': DoorClosed,
  'hand-heart': HandHeart,
  wind: Wind,
  sparkles: Sparkles,
  heart: Heart,
  lightbulb: Lightbulb,
  'arrow-right-circle': ArrowRightCircle,
};

interface GuidedStepProps {
  step: Step;
  response: StepResponse | undefined;
  onResponseChange: (response: StepResponse) => void;
}

export function GuidedStep({ step, response, onResponseChange }: GuidedStepProps) {
  const Icon = ICON_MAP[step.iconKey];

  const handleToggle = (option: string) => {
    const current = response?.selections ?? [];
    const next = current.includes(option)
      ? current.filter((s) => s !== option)
      : [...current, option];
    onResponseChange({
      stepId: step.id,
      selections: next,
      freeText: response?.freeText,
    });
  };

  const handleOtherChange = (value: string) => {
    onResponseChange({
      stepId: step.id,
      selections: response?.selections,
      freeText: value,
    });
  };

  const handleTextChange = (value: string) => {
    onResponseChange({
      stepId: step.id,
      selections: response?.selections,
      freeText: value,
    });
  };

  return (
    <div className="px-5 py-6 flex flex-col gap-4 min-h-[60vh]">
      {/* Step letter watermark + icon */}
      <div className="flex items-center gap-3">
        <span className="font-heading text-6xl text-harbor-blue/20 leading-none">
          {step.letter}
        </span>
        {Icon && <Icon className="w-8 h-8 text-harbor-blue/60" />}
      </div>

      {/* Step name and headline */}
      <h2 className="font-heading text-2xl text-harbor-blue">{step.name}</h2>
      <p className="font-heading text-lg text-ink-slate">{step.headline}</p>
      <p className="font-body text-base text-muted-slate leading-relaxed">{step.body}</p>

      {/* Input area based on inputType */}
      {step.inputType === 'chips' && step.chipOptions && (
        <div data-interactive>
          <ChipSelector
            options={step.chipOptions}
            selected={response?.selections ?? []}
            onToggle={handleToggle}
            optional={step.optional}
          />
        </div>
      )}

      {step.inputType === 'text' && (
        <div data-interactive>
          <textarea
            value={response?.freeText ?? ''}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="What did you notice?"
            className="w-full rounded-lg border border-mist-sage px-4 py-3 text-sm font-body text-ink-slate placeholder:text-muted-slate focus:border-harbor-blue focus:outline-none min-h-[100px] resize-none"
          />
          {step.optional && (
            <p className="text-xs text-muted-slate text-center mt-2">
              You can skip this step
            </p>
          )}
        </div>
      )}

      {step.inputType === 'chips-with-other' && step.chipOptions && (
        <div data-interactive>
          <ChipSelector
            options={step.chipOptions}
            selected={response?.selections ?? []}
            onToggle={handleToggle}
            allowOther
            otherValue={response?.freeText ?? ''}
            onOtherChange={handleOtherChange}
          />
        </div>
      )}
    </div>
  );
}
