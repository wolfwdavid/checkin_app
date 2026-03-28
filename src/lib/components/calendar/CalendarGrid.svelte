<script lang="ts">
  import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isToday as checkIsToday,
    isFuture as checkIsFuture,
    format,
  } from 'date-fns';
  import type { CheckIn, ContentmentLog } from '$lib/db/database';
  import CalendarDayCell from './CalendarDayCell.svelte';

  interface Props {
    year: number;
    month: number;
    checkIns: CheckIn[];
    contentment: ContentmentLog[];
    selectedDate: string | null;
    onSelectDate: (date: Date) => void;
  }

  let { year, month, checkIns, contentment, selectedDate, onSelectDate }: Props = $props();

  const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  let monthStart = $derived(startOfMonth(new Date(year, month)));
  let monthEnd = $derived(endOfMonth(new Date(year, month)));
  let gridStart = $derived(startOfWeek(monthStart, { weekStartsOn: 0 }));
  let gridEnd = $derived(endOfWeek(monthEnd, { weekStartsOn: 0 }));
  let days = $derived(eachDayOfInterval({ start: gridStart, end: gridEnd }));
</script>

<div>
  <!-- Day-of-week headers -->
  <div class="grid grid-cols-7 mb-1">
    {#each DAY_HEADERS as label}
      <div class="text-center font-body text-[13px] text-muted-slate py-1">
        {label}
      </div>
    {/each}
  </div>

  <!-- Day cells -->
  <div class="grid grid-cols-7">
    {#each days as day (format(day, 'yyyy-MM-dd'))}
      {@const dateStr = format(day, 'yyyy-MM-dd')}
      {@const dayCheckIns = checkIns.filter((c) => c.date === dateStr)}
      {@const dayContentment = contentment.filter((c) => c.date === dateStr)}
      <CalendarDayCell
        date={day}
        isCurrentMonth={isSameMonth(day, monthStart)}
        isToday={checkIsToday(day)}
        isFuture={checkIsFuture(day)}
        isSelected={selectedDate === dateStr}
        checkIns={dayCheckIns}
        contentment={dayContentment}
        onSelect={onSelectDate}
      />
    {/each}
  </div>
</div>
