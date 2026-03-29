<script lang="ts">
  import type { Step } from '$lib/content/method-steps';
  import type { StepResponse } from '$lib/db/database';
  import ChipSelector from './ChipSelector.svelte';
  import {
    DoorClosed,
    ShieldCheck,
    Wind,
    Sparkles,
    Heart,
    Lightbulb,
    ArrowRightCircle,
  } from 'lucide-svelte';

  const ICON_MAP: Record<string, typeof DoorClosed> = {
    'door-closed': DoorClosed,
    'shield-check': ShieldCheck,
    wind: Wind,
    sparkles: Sparkles,
    heart: Heart,
    lightbulb: Lightbulb,
    'arrow-right-circle': ArrowRightCircle,
  };

  interface Props {
    step: Step;
    response: StepResponse | undefined;
    onResponseChange: (response: StepResponse) => void;
  }

  let { step, response, onResponseChange }: Props = $props();

  const Icon = $derived(ICON_MAP[step.iconKey]);

  function handleToggle(option: string) {
    const current = response?.selections ?? [];
    const next = current.includes(option)
      ? current.filter((s) => s !== option)
      : [...current, option];
    onResponseChange({
      stepId: step.id,
      selections: next,
      freeText: response?.freeText,
    });
  }

  function handleOtherChange(value: string) {
    onResponseChange({
      stepId: step.id,
      selections: response?.selections,
      freeText: value,
    });
  }

  function handleTextChange(value: string) {
    onResponseChange({
      stepId: step.id,
      selections: response?.selections,
      freeText: value,
    });
  }
</script>

<div class="px-5 py-6 flex flex-col gap-4 min-h-[60vh]">
  <div class="flex items-center gap-3">
    <span class="font-display text-6xl text-harbor-blue/20 leading-none">
      {step.letter}
    </span>
    {#if Icon}
      <svelte:component this={Icon} class="w-8 h-8 text-harbor-blue/60" />
    {/if}
  </div>

  <h2 class="font-display text-2xl text-harbor-blue">{step.name}</h2>
  <p class="font-display text-lg text-ink-slate">{step.headline}</p>
  <p class="font-body text-base text-muted-slate leading-relaxed">{step.body}</p>

  {#if step.inputType === 'chips' && step.chipOptions}
    <div data-interactive>
      <ChipSelector
        options={step.chipOptions}
        selected={response?.selections ?? []}
        onToggle={handleToggle}
        optional={step.optional}
      />
    </div>
  {/if}

  {#if step.inputType === 'text'}
    <div data-interactive>
      <textarea
        value={response?.freeText ?? ''}
        oninput={(e) => handleTextChange(e.currentTarget.value)}
        placeholder="What did you notice?"
        class="w-full rounded-lg border border-mist-sage px-4 py-3 text-sm font-body text-ink-slate placeholder:text-muted-slate focus:border-harbor-blue focus:outline-none min-h-[100px] resize-none"
      ></textarea>
      {#if step.optional}
        <p class="text-xs text-muted-slate text-center mt-2">
          You can skip this step
        </p>
      {/if}
    </div>
  {/if}

  {#if step.inputType === 'chips-with-other' && step.chipOptions}
    <div data-interactive>
      <ChipSelector
        options={step.chipOptions}
        selected={response?.selections ?? []}
        onToggle={handleToggle}
        allowOther={true}
        otherValue={response?.freeText ?? ''}
        onOtherChange={handleOtherChange}
      />
    </div>
  {/if}
</div>
