<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { METHOD_STEPS } from '$lib/content/method-steps';
  import {
    LockKeyhole,
    Wind,
    ArrowDown,
    Sparkles,
    Heart,
    Lightbulb,
    ArrowRightCircle,
  } from 'lucide-svelte';

  const ICON_MAP: Record<string, typeof LockKeyhole> = {
    'keyhole': LockKeyhole,
    wind: Wind,
    'arrow-down': ArrowDown,
    sparkles: Sparkles,
    heart: Heart,
    lightbulb: Lightbulb,
    'arrow-right-circle': ArrowRightCircle,
  };
</script>

<div class="px-5 py-6 flex flex-col gap-4">
  <h1 class="font-display text-2xl text-harbor-blue text-center">
    The 7 Steps
  </h1>
  <p class="font-body text-sm text-muted-slate text-center">
    A quick look at each step before you begin
  </p>

  <div class="flex flex-col gap-3 mt-2">
    {#each METHOD_STEPS as step}
      {@const Icon = ICON_MAP[step.iconKey]}
      <div class="rounded-card bg-white shadow-card p-4 flex items-start gap-3">
        <div class="w-8 h-8 rounded-full bg-harbor-blue text-white flex items-center justify-center font-body text-sm font-extrabold shrink-0">
          {step.letter}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            {#if Icon}
              <Icon class="w-4 h-4 text-harbor-blue shrink-0" />
            {/if}
            <span class="font-display text-base text-ink-slate">{step.name}</span>
          </div>
          <p class="font-body text-sm text-muted-slate mt-0.5">{step.headline}</p>
          <p class="font-body text-xs text-muted-slate/80 mt-1 leading-relaxed">{step.body}</p>
        </div>
      </div>
    {/each}
  </div>

  <button
    type="button"
    onclick={() => goto(`${base}/checkin/guided/`)}
    class="mt-4 w-full rounded-card bg-harbor-blue text-white py-3 font-display text-base hover:bg-harbor-blue/90 transition-colors"
  >
    Begin Check-In
  </button>
</div>
