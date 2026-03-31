<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { BookOpen } from 'lucide-svelte';
  import { useLiveQuery } from '$lib/hooks/dexie.svelte';
  import {
    useTodayContentment,
    useLastCheckIn,
    useWeekActivity,
    useTodayPromptStatus
  } from '$lib/hooks/checkin-data.svelte';
  import { saveQuickLog } from '$lib/utils/checkin-persistence';
  import { fireBalloons } from '$lib/utils/celebration';
  import { getRandomQuote, type WisdomQuote } from '$lib/content/wisdom-quotes';
  import {
    TEACHING_VIDEO_ID,
    TEACHING_VIDEO_TITLE,
    TEACHING_VIDEO_DURATION
  } from '$lib/content/video-config';
  import VideoCard from '$lib/components/video/VideoCard.svelte';
  import ContentmentCard from '$lib/components/checkin/ContentmentCard.svelte';
  import LastProcessCard from '$lib/components/checkin/LastProcessCard.svelte';
  import ActivityStrip from '$lib/components/checkin/ActivityStrip.svelte';
  import DailyPromptModal from '$lib/components/daily-prompt/DailyPromptModal.svelte';
  import SkippedBanner from '$lib/components/daily-prompt/SkippedBanner.svelte';
  import { dailyPromptStore } from '$lib/stores/daily-prompt-store';
  import { db } from '$lib/db/database';
  import logoSrc from '$lib/assets/check-in-logo.png';

  function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  const todayContentment = useTodayContentment();
  const lastCheckIn = useLastCheckIn();
  const weekActivity = useWeekActivity();
  const promptStatus = useTodayPromptStatus();

  const showVideoPref = useLiveQuery(() => db.preferences.get('showVideoOnHome'));
  const showRefresherPref = useLiveQuery(() => db.preferences.get('showRefresherOnHome'));
  const checkInTypePref = useLiveQuery(() => db.preferences.get('defaultCheckInType'));

  let showVideo = $derived((showVideoPref.value?.value as boolean) ?? true);
  let showRefresher = $derived((showRefresherPref.value?.value as boolean) ?? true);
  let defaultCheckInType = $derived((checkInTypePref.value?.value as string) ?? 'guided');
  let primaryIsGuided = $derived(defaultCheckInType === 'guided');

  let showCelebration = $state(false);
  let quote = $state<WisdomQuote | null>(null);
  let countdown = $state(0);

  // Auto-open daily prompt on mount if unanswered today (D-09)
  $effect(() => {
    if (promptStatus.value === undefined) return; // still loading
    if (promptStatus.value === null && !$dailyPromptStore.skippedToday && !$dailyPromptStore.isOpen) {
      dailyPromptStore.open();
    }
  });

  // Open prompt from notification tap URL param (D-22)
  $effect(() => {
    if ($page.url.searchParams.get('prompt') === 'true') {
      dailyPromptStore.open();
    }
  });

  async function handleQuickLog() {
    await saveQuickLog();
    const selectedQuote = getRandomQuote();
    quote = selectedQuote;
    showCelebration = true;
    countdown = 9;
    fireBalloons();
  }

  function dismissCelebration() {
    showCelebration = false;
    quote = null;
  }

  $effect(() => {
    if (!showCelebration) return;
    const tick = setInterval(() => {
      countdown = Math.max(0, countdown - 1);
    }, 1000);
    const timer = setTimeout(dismissCelebration, 9000);
    return () => {
      clearTimeout(timer);
      clearInterval(tick);
    };
  });
</script>

<div class="px-5 py-6 pb-24 space-y-4">
  <!-- Skipped banner (D-12) -->
  <SkippedBanner />

  <!-- Greeting (HOME-01) -->
  <div class="flex items-center justify-between">
    <div>
      <h1 class="font-heading text-2xl text-ink-slate">
        {getGreeting()}
      </h1>
      <p class="mt-1 font-body text-sm text-muted-slate">
        Ready for your daily reset?
      </p>
    </div>
    <img src={logoSrc} alt="C.H.E.C.K.-I.N. logo" class="w-12 h-12 object-contain" />
  </div>

  <!-- Start Check-In CTA (HOME-01, CHKN-01) -->
  <button
    onclick={() => goto(`${base}/checkin`)}
    class={primaryIsGuided
      ? 'w-full rounded-card bg-harbor-blue py-4 font-heading text-lg text-white shadow-card'
      : 'w-full rounded-card border-2 border-harbor-blue py-3 font-heading text-base text-harbor-blue'}
  >
    Start Check-In
  </button>

  <!-- Quick Log CTA (HOME-02, CHKN-10, D-17) -->
  <button
    onclick={handleQuickLog}
    class={primaryIsGuided
      ? 'w-full rounded-card border-2 border-harbor-blue py-3 font-heading text-base text-harbor-blue'
      : 'w-full rounded-card bg-harbor-blue py-4 font-heading text-lg text-white shadow-card'}
  >
    I did it!
  </button>

  <!-- Contentment Card (HOME-03) -->
  <ContentmentCard contentment={todayContentment.value} />

  <!-- Last Process Card (HOME-04) -->
  <LastProcessCard lastCheckIn={lastCheckIn.value} />

  <!-- Activity Strip (HOME-05) -->
  <ActivityStrip checkIns={weekActivity.value} />

  <!-- Refresher Card (HOME-06) -->
  {#if showRefresher}
    <button
      onclick={() => goto(`${base}/learn`)}
      class="flex w-full items-center gap-3 rounded-card bg-white p-4 text-left shadow-card"
    >
      <BookOpen size={20} class="shrink-0 text-harbor-blue" />
      <div>
        <p class="font-heading text-sm text-harbor-blue">
          Need a refresher?
        </p>
        <p class="mt-0.5 text-xs text-muted-slate">
          Review the 7-step method
        </p>
      </div>
    </button>
  {/if}

  <!-- Video Link (HOME-07, D-03) -->
  {#if showVideo}
    <VideoCard
      variant="card"
      videoId={TEACHING_VIDEO_ID}
      title={TEACHING_VIDEO_TITLE}
      duration={TEACHING_VIDEO_DURATION}
    />
  {/if}

  <!-- Quick-log celebration overlay (D-18) -->
  {#if showCelebration && quote}
    <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
    <div
      role="dialog"
      aria-label="Celebration"
      onclick={dismissCelebration}
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink-slate/40 px-8"
    >
      <div class="rounded-card bg-white p-8 text-center shadow-card">
        <p class="font-heading text-xl text-harbor-blue">
          {quote.text}
        </p>
        <p class="mt-3 text-xs text-muted-slate italic">
          &mdash; {quote.source}
        </p>
        <p class="mt-4 text-xs text-muted-slate">{countdown}s</p>
      </div>
    </div>
  {/if}

  <!-- Daily prompt modal overlay (D-09) -->
  <DailyPromptModal />
</div>
