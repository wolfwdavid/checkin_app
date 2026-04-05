<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  import { ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { format } from 'date-fns';
  import {
    useMonthCheckIns,
    useMonthContentment
  } from '$lib/hooks/checkin-data.svelte';
  import { getRandomQuote } from '$lib/content/wisdom-quotes';
  import CalendarGrid from '$lib/components/calendar/CalendarGrid.svelte';
  import CalendarLegend from '$lib/components/calendar/CalendarLegend.svelte';
  import DayDetailDrawer from '$lib/components/calendar/DayDetailDrawer.svelte';
  import ViewToggle from '$lib/components/calendar/ViewToggle.svelte';
  import TrendView from '$lib/components/calendar/TrendView.svelte';
  import RangeSelector from '$lib/components/calendar/RangeSelector.svelte';

  type ViewMode = 'calendar' | 'trends';

  const now = new Date();
  let year = $state(now.getFullYear());
  let month = $state(now.getMonth());
  let selectedDate = $state<string | null>(null);
  let viewMode = $state<ViewMode>('calendar');
  let rangeDays = $state(7);
  let navDirection = $state(0);

  const checkIns = useMonthCheckIns(() => year, () => month);
  const contentment = useMonthContentment(() => year, () => month);

  let isCurrentMonth = $derived(year === now.getFullYear() && month === now.getMonth());

  const wisdomQuote = getRandomQuote();

  let isEmpty = $derived(
    checkIns.value !== undefined &&
    contentment.value !== undefined &&
    checkIns.value.length === 0 &&
    contentment.value.length === 0
  );

  function goToPrevMonth() {
    navDirection = -1;
    if (month === 0) {
      year = year - 1;
      month = 11;
    } else {
      month = month - 1;
    }
  }

  function goToNextMonth() {
    if (isCurrentMonth) return;
    navDirection = 1;
    if (month === 11) {
      year = year + 1;
      month = 0;
    } else {
      month = month + 1;
    }
  }

  function handleSelectDate(date: Date) {
    const dateStr = format(date, 'yyyy-MM-dd');
    selectedDate = dateStr;
  }

  let monthYearLabel = $derived(format(new Date(year, month), 'MMMM yyyy'));
</script>

<div class="px-4 pt-6 pb-4">
  <!-- Screen title -->
  <div class="flex items-center gap-2 mb-4">
    <h1 class="font-heading text-[26px] font-semibold text-ink-slate">
      {viewMode === 'calendar' ? 'Your Journey' : 'Your Trends'}
    </h1>
    <img src="{base}/check-in-logo.png" alt="C.H.E.C.K.-I.N. logo" class="w-[168px] h-[168px] object-contain shrink-0 ml-auto" />
  </div>

  <!-- View toggle -->
  <div class="mb-4">
    <ViewToggle value={viewMode} onChange={(v) => (viewMode = v)} />
  </div>

  {#if viewMode === 'calendar'}
    <!-- Month navigation -->
    <div class="flex items-center justify-between mb-4">
      <button
        type="button"
        onclick={goToPrevMonth}
        aria-label="Previous month"
        class="p-1 text-harbor-blue"
      >
        <ChevronLeft size={24} />
      </button>

      {#key `${year}-${month}`}
        <h2
          class="font-display text-[26px] font-semibold text-ink-slate"
          in:fly={{ x: navDirection * 30, duration: 200 }}
          out:fly={{ x: navDirection * -30, duration: 200 }}
        >
          {monthYearLabel}
        </h2>
      {/key}

      <button
        type="button"
        onclick={goToNextMonth}
        disabled={isCurrentMonth}
        aria-label="Next month"
        class="p-1 {isCurrentMonth ? 'text-muted-slate/30 cursor-not-allowed' : 'text-harbor-blue'}"
      >
        <ChevronRight size={24} />
      </button>
    </div>

    {#if isEmpty}
      <!-- Empty state -->
      <div class="flex flex-col items-center justify-center py-16 px-6 text-center">
        <p class="font-display text-xl font-semibold text-ink-slate mb-2">
          &ldquo;{wisdomQuote.text}&rdquo;
        </p>
        <p class="font-body text-[13px] text-muted-slate mb-6">
          -- {wisdomQuote.source}
        </p>
        <p class="font-body text-base text-muted-slate mb-6">
          Start your first check-in whenever you are ready
        </p>
        <a
          href="{base}/checkin"
          class="px-6 py-3 bg-harbor-blue text-white rounded-full font-body text-base"
        >
          Begin a check-in
        </a>
      </div>
    {:else}
      <CalendarGrid
        {year}
        {month}
        checkIns={checkIns.value ?? []}
        contentment={contentment.value ?? []}
        {selectedDate}
        onSelectDate={handleSelectDate}
      />
      <CalendarLegend />
    {/if}
  {/if}

  {#if viewMode === 'trends'}
    <div
      class="flex flex-col gap-4"
      in:fade={{ duration: 200 }}
    >
      <RangeSelector value={rangeDays} onChange={(v) => (rangeDays = v)} />
      <TrendView {rangeDays} />
    </div>
  {/if}

  <!-- Day detail drawer -->
  {#if selectedDate}
    <DayDetailDrawer
      isOpen={selectedDate !== null}
      date={selectedDate}
      onClose={() => (selectedDate = null)}
    />
  {/if}
</div>
