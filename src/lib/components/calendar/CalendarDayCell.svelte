<script lang="ts">
  import { format } from 'date-fns';
  import { Heart } from 'lucide-svelte';
  import type { CheckIn, ContentmentLog } from '$lib/db/database';

  interface Props {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isFuture: boolean;
    isSelected: boolean;
    checkIns: CheckIn[];
    contentment: ContentmentLog[];
    onSelect: (date: Date) => void;
  }

  let {
    date,
    isCurrentMonth,
    isToday,
    isFuture,
    isSelected,
    checkIns,
    contentment,
    onSelect,
  }: Props = $props();

  let dayNumber = $derived(date.getDate());
  let hasGuidedCheckIn = $derived(checkIns.some((c) => c.type === 'guided'));
  let hasQuickLog = $derived(checkIns.some((c) => c.type === 'quick-log'));
  let hasCheckIn = $derived(checkIns.length > 0);
  let hasContentment = $derived(contentment.length > 0);

  function buildAriaLabel(): string {
    const parts = [format(date, 'MMMM d')];
    if (hasGuidedCheckIn) parts.push('guided check-in');
    else if (hasQuickLog) parts.push('quick log');
    if (hasContentment) {
      const latest = contentment[contentment.length - 1];
      parts.push(`contentment ${latest.level}`);
    }
    return parts.join(', ');
  }
</script>

{#if isFuture}
  <div
    class="relative flex flex-col items-center justify-start pt-1 min-h-[40px] min-w-[40px]"
    aria-disabled="true"
    style="pointer-events: none;"
  >
    <span class="font-body text-base text-muted-slate/50">{dayNumber}</span>
  </div>
{:else}
  <button
    type="button"
    role="button"
    aria-label={buildAriaLabel()}
    onclick={() => onSelect(date)}
    class="relative flex flex-col items-center justify-start pt-1 min-h-[40px] min-w-[40px] rounded-lg active:scale-95 transition-transform duration-100 {isSelected
      ? 'ring-2 ring-sand-gold'
      : ''} {isToday ? 'bg-mist-sage' : ''} {!isCurrentMonth ? 'opacity-40' : ''}"
  >
    <span class="font-body text-base text-ink-slate">{dayNumber}</span>
    <!-- Markers -->
    <div class="absolute bottom-0.5 flex flex-col items-center gap-[2px]">
      {#if hasCheckIn}
        <span
          class="inline-block w-1.5 h-1.5 rounded-full {hasGuidedCheckIn
            ? 'bg-harbor-blue'
            : 'border-[1.5px] border-harbor-blue bg-transparent'}"
        ></span>
      {/if}
      {#if hasContentment}
        <Heart size={8} class="text-sand-gold fill-sand-gold" />
      {/if}
    </div>
  </button>
{/if}
