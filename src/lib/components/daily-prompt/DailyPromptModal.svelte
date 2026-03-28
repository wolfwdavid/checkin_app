<script lang="ts">
  import { fly } from 'svelte/transition';
  import { ChevronLeft } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { liveQuery } from 'dexie';
  import { startOfWeek } from 'date-fns';
  import { db } from '$lib/db/database';
  import { dailyPromptStore } from '$lib/stores/daily-prompt-store';
  import { saveDailyPrompt } from '$lib/utils/checkin-persistence';
  import ProgressDots from '$lib/components/onboarding/ProgressDots.svelte';
  import ContentmentSlider from '$lib/components/daily-prompt/ContentmentSlider.svelte';

  const lastProcessOptions = [
    'Today',
    'Yesterday',
    'Earlier this week',
    "I haven't recently",
  ];

  let saveError = $state(false);
  let saving = $state(false);

  // Contentment frequency preference (STNG-05)
  let freqPref = $state<{ key: string; value: unknown } | undefined>(undefined);
  let shouldSkipContentment = $state<boolean | undefined>(undefined);

  $effect(() => {
    const sub = liveQuery(() => db.preferences.get('contentmentFrequency')).subscribe({
      next: (val) => { freqPref = val; },
    });
    return () => sub.unsubscribe();
  });

  let contentmentFrequency = $derived((freqPref?.value as string) ?? 'every-checkin');

  $effect(() => {
    const freq = contentmentFrequency;
    const sub = liveQuery(async () => {
      if (freq === 'every-checkin') return false;
      const today = new Date().toISOString().slice(0, 10);
      if (freq === 'daily') {
        const count = await db.contentmentLogs.where('date').equals(today).count();
        return count > 0;
      }
      if (freq === 'weekly') {
        const weekStart = startOfWeek(new Date());
        const count = await db.contentmentLogs
          .where('date')
          .aboveOrEqual(weekStart.toISOString().slice(0, 10))
          .count();
        return count > 0;
      }
      return false;
    }).subscribe({
      next: (val) => { shouldSkipContentment = val; },
    });
    return () => sub.unsubscribe();
  });

  let contentmentSkippedByFreq = $derived(shouldSkipContentment === true);

  // Auto-advance past contentment step when frequency says skip
  $effect(() => {
    if ($dailyPromptStore.currentStep === 1 && shouldSkipContentment === true) {
      dailyPromptStore.nextStep();
    }
  });

  async function handleSave(action: 'saved' | 'started-checkin') {
    if (!$dailyPromptStore.lastProcess || ($dailyPromptStore.contentmentLevel === null && !contentmentSkippedByFreq)) return;
    saving = true;
    saveError = false;
    try {
      await saveDailyPrompt(
        $dailyPromptStore.lastProcess,
        $dailyPromptStore.contentmentLevel,
        $dailyPromptStore.word || undefined,
        $dailyPromptStore.note || undefined,
        action,
      );
      dailyPromptStore.close();
      dailyPromptStore.reset();
      if (action === 'started-checkin') {
        goto(`${base}/checkin`);
      }
    } catch {
      saveError = true;
    } finally {
      saving = false;
    }
  }

  function handleSkip() {
    dailyPromptStore.skip();
  }
</script>

{#if $dailyPromptStore.isOpen}
  <div
    class="fixed inset-0 z-50 flex flex-col bg-soft-paper"
    transition:fly={{ y: '100%', duration: 350 }}
  >
    <!-- Header -->
    <div class="flex items-center px-4 pt-4">
      {#if $dailyPromptStore.currentStep > 0}
        <button
          type="button"
          onclick={() => dailyPromptStore.prevStep()}
          class="p-1 text-harbor-blue"
          aria-label="Go back"
        >
          <ChevronLeft size={24} />
        </button>
      {:else}
        <div class="w-8"></div>
      {/if}
      <div class="flex-1">
        <ProgressDots total={5} current={$dailyPromptStore.currentStep} />
      </div>
      <div class="w-8"></div>
    </div>

    <!-- Content -->
    <div class="flex-1 flex flex-col justify-center px-6 pb-8">
      <!-- Step 1: Last process -->
      {#if $dailyPromptStore.currentStep === 0}
        <div class="flex flex-col items-center gap-6">
          <h2 class="font-display text-[20px] font-semibold text-ink-slate text-center">
            When did you last check in with yourself?
          </h2>
          <div class="grid grid-cols-2 gap-3 w-full max-w-sm">
            {#each lastProcessOptions as option}
              {@const isSelected = $dailyPromptStore.lastProcess === option}
              <button
                type="button"
                onclick={() => {
                  dailyPromptStore.setLastProcess(option);
                  dailyPromptStore.nextStep();
                }}
                class="rounded-full py-3 px-4 font-body text-sm transition-colors {isSelected
                  ? 'bg-harbor-blue text-white border-2 border-harbor-blue'
                  : 'bg-transparent text-harbor-blue border-2 border-harbor-blue'}"
              >
                {option}
              </button>
            {/each}
          </div>
        </div>
      {/if}

      <!-- Step 2: Contentment -->
      {#if $dailyPromptStore.currentStep === 1}
        <div class="flex flex-col items-center gap-6">
          <h2 class="font-display text-[20px] font-semibold text-ink-slate text-center">
            How content are you feeling right now?
          </h2>
          <div class="w-full max-w-sm">
            <ContentmentSlider
              value={$dailyPromptStore.contentmentLevel}
              onChange={(level) => dailyPromptStore.setContentmentLevel(level)}
            />
          </div>
          <button
            type="button"
            disabled={$dailyPromptStore.contentmentLevel === null}
            onclick={() => dailyPromptStore.nextStep()}
            class="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      {/if}

      <!-- Step 3: One word -->
      {#if $dailyPromptStore.currentStep === 2}
        <div class="flex flex-col items-center gap-6">
          <div class="text-center">
            <h2 class="font-display text-[20px] font-semibold text-ink-slate">
              One word for today
            </h2>
            <p class="mt-2 font-body text-base text-muted-slate">
              Optional &mdash; whatever comes to mind
            </p>
          </div>
          <input
            type="text"
            value={$dailyPromptStore.word}
            oninput={(e) => dailyPromptStore.setWord(e.currentTarget.value)}
            maxlength={30}
            placeholder="Your word"
            class="w-full max-w-sm text-center border-b-2 border-harbor-blue bg-transparent py-2 font-body text-base text-ink-slate placeholder:text-muted-slate/50 focus:outline-none"
          />
          <button
            type="button"
            onclick={() => dailyPromptStore.nextStep()}
            class="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white"
          >
            Next
          </button>
          <button
            type="button"
            onclick={() => dailyPromptStore.nextStep()}
            class="font-body text-[13px] text-muted-slate"
          >
            Skip
          </button>
        </div>
      {/if}

      <!-- Step 4: Note -->
      {#if $dailyPromptStore.currentStep === 3}
        <div class="flex flex-col items-center gap-6">
          <div class="text-center">
            <h2 class="font-display text-[20px] font-semibold text-ink-slate">
              Anything else?
            </h2>
            <p class="mt-2 font-body text-base text-muted-slate">
              Optional &mdash; a thought, a feeling, a reminder
            </p>
          </div>
          <textarea
            value={$dailyPromptStore.note}
            oninput={(e) => dailyPromptStore.setNote(e.currentTarget.value)}
            maxlength={200}
            rows={3}
            placeholder="Your thoughts..."
            class="w-full max-w-sm rounded-card border border-mist-sage bg-transparent p-3 font-body text-base text-ink-slate placeholder:text-muted-slate/50 focus:border-harbor-blue focus:outline-none resize-none"
          ></textarea>
          <button
            type="button"
            onclick={() => dailyPromptStore.nextStep()}
            class="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white"
          >
            Next
          </button>
          <button
            type="button"
            onclick={() => dailyPromptStore.nextStep()}
            class="font-body text-[13px] text-muted-slate"
          >
            Skip
          </button>
        </div>
      {/if}

      <!-- Step 5: Actions -->
      {#if $dailyPromptStore.currentStep === 4}
        <div class="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
          {#if saveError}
            <div class="w-full rounded-card bg-red-50 p-3 text-center">
              <p class="font-body text-sm text-red-700">
                Couldn&apos;t save your entry. Please try again.
              </p>
              <button
                type="button"
                onclick={() => handleSave('saved')}
                class="mt-2 font-body text-sm text-harbor-blue underline"
              >
                Try again
              </button>
            </div>
          {/if}
          <button
            type="button"
            disabled={saving}
            onclick={() => handleSave('saved')}
            class="w-full rounded-full bg-harbor-blue py-3 font-body text-base text-white disabled:opacity-60"
          >
            Log my check-in
          </button>
          <button
            type="button"
            disabled={saving}
            onclick={() => handleSave('started-checkin')}
            class="w-full rounded-full border-2 border-harbor-blue bg-white py-3 font-body text-base text-harbor-blue disabled:opacity-60"
          >
            Log and start a check-in
          </button>
          <button
            type="button"
            onclick={handleSkip}
            class="font-body text-[13px] text-muted-slate mt-2"
          >
            Skip for today
          </button>
        </div>
      {/if}
    </div>
  </div>
{/if}
