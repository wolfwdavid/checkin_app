<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { METHOD_STEPS } from '$lib/content/method-steps';
  import { useUnlockedStepCount } from '$lib/hooks/checkin-data.svelte';
  import {
    LockKeyhole,
    Lock,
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

  const unlocked = useUnlockedStepCount();
  const unlockedCount = $derived(unlocked.value ?? 0);
  const allUnlocked = $derived(unlockedCount >= 7);
</script>

<div class="px-5 py-6 flex flex-col gap-4">
  <h1 class="font-display text-2xl text-harbor-blue text-center">
    The 7 Steps
  </h1>
  <p class="font-body text-sm text-muted-slate text-center">
    {#if allUnlocked}
      A quick look at each step before you begin
    {:else}
      {unlockedCount} of 7 steps unlocked — check in daily to unlock the next
    {/if}
  </p>

  <div class="flex flex-col gap-3 mt-2">
    {#each METHOD_STEPS as step, i}
      {@const Icon = ICON_MAP[step.iconKey]}
      {@const isUnlocked = i <= unlockedCount}
      {@const isCurrent = i === unlockedCount && !allUnlocked}
      <div class="rounded-card p-4 flex items-start gap-3 {isUnlocked
        ? 'bg-white shadow-card'
        : 'bg-mist-sage/30'}">
        <div class="w-8 h-8 rounded-full flex items-center justify-center font-body text-sm font-extrabold shrink-0 {isUnlocked
          ? 'bg-harbor-blue text-white'
          : 'bg-muted-slate/30 text-muted-slate/60'}">
          {step.letter}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            {#if isUnlocked && Icon}
              <Icon class="w-4 h-4 text-harbor-blue shrink-0" />
            {:else if !isUnlocked}
              <Lock class="w-4 h-4 text-muted-slate/40 shrink-0" />
            {/if}
            <span class="font-display text-base {isUnlocked ? 'text-ink-slate' : 'text-muted-slate/60'}">
              {step.name}
            </span>
            {#if isCurrent}
              <span class="text-[10px] font-body font-medium text-harbor-blue bg-harbor-blue/10 px-2 py-0.5 rounded-full">
                Up next
              </span>
            {/if}
          </div>
          {#if isUnlocked}
            <p class="font-body text-sm text-muted-slate mt-0.5">{step.headline}</p>
            <p class="font-body text-xs text-muted-slate/80 mt-1 leading-relaxed">{step.body}</p>
          {:else}
            <p class="font-body text-sm text-muted-slate/50 mt-0.5 italic">Check in to unlock</p>
          {/if}
        </div>
      </div>
    {/each}
  </div>

  <button
    type="button"
    onclick={() => goto(`${base}/checkin/guided/`)}
    class="mt-4 w-full rounded-card bg-harbor-blue text-white py-3 font-display text-base hover:bg-harbor-blue/90 transition-colors"
  >
    {#if allUnlocked}
      Begin Check-In
    {:else}
      Practice: {METHOD_STEPS[unlockedCount]?.name ?? 'Close'}
    {/if}
  </button>
</div>
