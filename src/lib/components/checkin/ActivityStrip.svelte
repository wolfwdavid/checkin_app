<script lang="ts">
  import { format, subDays } from 'date-fns';
  import type { CheckIn } from '$lib/db/database';

  interface Props {
    checkIns: CheckIn[] | undefined;
  }

  let { checkIns }: Props = $props();

  const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  let days = $derived.by(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const date = subDays(today, 6 - i);
      return {
        dateStr: format(date, 'yyyy-MM-dd'),
        label: DAY_LABELS[date.getDay()],
      };
    });
  });

  let checkInDates = $derived(new Set(checkIns?.map((c) => c.date)));
</script>

<div class="rounded-card bg-white p-4 shadow-card">
  <p class="mb-3 font-heading text-sm text-harbor-blue">This Week</p>
  <div class="flex items-center justify-between gap-1">
    {#each days as day}
      {@const hasActivity = checkInDates.has(day.dateStr)}
      <div class="flex flex-col items-center gap-1">
        <div
          class="h-3 w-3 rounded-full {hasActivity ? 'bg-harbor-blue' : 'bg-mist-sage'}"
        ></div>
        <span class="text-xs text-muted-slate">{day.label}</span>
      </div>
    {/each}
  </div>
</div>
