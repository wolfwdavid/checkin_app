<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { onboardingStore } from '$lib/stores/onboarding-store';
  import { METHOD_STEPS } from '$lib/content/method-steps';
  import { TEACHING_VIDEO_ID, TEACHING_VIDEO_TITLE, TEACHING_VIDEO_DURATION } from '$lib/content/video-config';
  import { requestNotificationPermission } from '$lib/utils/notifications';
  import { Shield, Bell, Sparkles, Heart } from 'lucide-svelte';
  import ProgressDots from '$lib/components/onboarding/ProgressDots.svelte';
  import OnboardingNav from '$lib/components/onboarding/OnboardingNav.svelte';
  import VideoCard from '$lib/components/video/VideoCard.svelte';

  const currentStep = $derived($onboardingStore.currentStep);
  const direction = $derived($onboardingStore.direction);

  // Value prop cards sub-state
  let cardIndex = $state(0);

  // Reminder presets
  const PRESETS = [
    { label: 'Morning', value: '08:00' },
    { label: 'Midday', value: '12:00' },
    { label: 'Evening', value: '18:00' },
  ];
  const PRESET_VALUES = new Set(PRESETS.map((p) => p.value));
  let isCustomMode = $state(false);

  // Tones
  const TONES = [
    { id: 'gentle', name: 'Gentle', description: 'Soft and encouraging' },
    { id: 'practical', name: 'Practical', description: 'Straightforward and clear' },
    { id: 'warm', name: 'Warm', description: 'Friendly and personal' },
    { id: 'minimal', name: 'Minimal', description: 'Brief and to the point' },
  ];

  // Goals
  const GOALS = [
    'Build a daily reset habit',
    'Manage stress better',
    'Find more calm in my day',
    'Improve focus and clarity',
    'Be kinder to myself',
  ];

  // Privacy
  const PRIVACY_COMMITMENTS = [
    'Everything stays on your device',
    'No accounts or sign-ups',
    'No data sent anywhere',
    'No tracking or analytics',
  ];

  // Value prop cards
  const VALUE_CARDS = [
    { icon: Sparkles, title: 'A simple daily reset', body: 'Seven steps you can do anywhere — at your desk, in the bathroom, on a walk. Takes just a few minutes.' },
    { icon: Shield, title: 'Completely private', body: 'Everything stays on your device. No accounts, no tracking, no data collection. Your practice is yours alone.' },
    { icon: Heart, title: 'No guilt, no streaks', body: 'Build the habit at your own pace. Missed a day? That is perfectly fine. This is about contentment, not perfection.' },
  ];

  async function skipAll() {
    await onboardingStore.skipOnboarding();
    goto(`${base}/`, { replaceState: true });
  }

  async function finish() {
    await onboardingStore.completeOnboarding();
    goto(`${base}/`, { replaceState: true });
  }

  async function allowNotifications() {
    await requestNotificationPermission();
    await finish();
  }
</script>

<div class="min-h-screen bg-soft-paper flex flex-col">
  {#key currentStep}
    <div
      class="flex-1 flex flex-col"
      in:fly={{ x: direction > 0 ? 100 : -100, duration: 300 }}
      out:fly={{ x: direction > 0 ? -100 : 100, duration: 300 }}
    >
      <!-- Step 0: Splash -->
      {#if currentStep === 0}
        <div class="flex flex-1 flex-col items-center justify-center px-6">
          <h1 class="font-display text-4xl font-semibold text-harbor-blue text-center">
            C.H.E.C.K.-I.N.
          </h1>
          <p class="font-body text-lg text-muted-slate text-center mt-3">
            A daily reset you can do anywhere
          </p>
          <button
            onclick={() => onboardingStore.next()}
            class="w-full bg-harbor-blue text-white font-body font-medium py-4 rounded-button text-lg mt-10"
          >
            Get Started
          </button>
          <div class="mt-4">
            <VideoCard variant="button" videoId={TEACHING_VIDEO_ID} />
          </div>
        </div>

      <!-- Step 1: Value Props -->
      {:else if currentStep === 1}
        <div class="flex flex-1 flex-col">
          <div class="flex flex-1 items-center justify-center">
            <div class="mx-6 rounded-card bg-white p-8 shadow-card">
              <div class="flex flex-col items-center">
                <svelte:component this={VALUE_CARDS[cardIndex].icon} size={48} class="text-harbor-blue" />
                <h2 class="font-display text-2xl text-harbor-blue mt-4 text-center">{VALUE_CARDS[cardIndex].title}</h2>
                <p class="font-body text-muted-slate mt-3 text-center leading-relaxed">{VALUE_CARDS[cardIndex].body}</p>
              </div>
            </div>
          </div>
          <div class="flex justify-center gap-2 py-4">
            {#each VALUE_CARDS as _, i}
              <div class="h-2 w-2 rounded-full transition-colors duration-300 {i === cardIndex ? 'bg-harbor-blue' : 'bg-mist-sage'}"></div>
            {/each}
          </div>
          <OnboardingNav
            onNext={() => { if (cardIndex < VALUE_CARDS.length - 1) { cardIndex++; } else { onboardingStore.next(); } }}
            onBack={() => { if (cardIndex > 0) { cardIndex--; } else { onboardingStore.back(); } }}
            onSkip={skipAll}
            showBack={true}
          />
        </div>

      <!-- Step 2: Step Explainer -->
      {:else if currentStep === 2}
        <div class="flex flex-1 flex-col">
          <h2 class="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
            The 7 steps of C.H.E.C.K.-I.N.
          </h2>
          <p class="font-body text-muted-slate text-center mt-2 px-6">
            A simple process you will learn to do from memory
          </p>
          <div class="flex-1 overflow-y-auto mt-4 pb-2">
            {#each METHOD_STEPS as step}
              <div class="flex gap-4 px-6 py-3 items-start">
                <div class="w-10 h-10 rounded-full bg-harbor-blue text-white flex items-center justify-center font-display text-lg font-bold shrink-0">
                  {step.letter}
                </div>
                <div>
                  <p class="font-body font-semibold text-ink-slate">{step.name}</p>
                  <p class="font-body text-sm text-muted-slate mt-0.5">{step.headline}</p>
                </div>
              </div>
            {/each}
          </div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} />
        </div>

      <!-- Step 3: Video Suggestion -->
      {:else if currentStep === 3}
        <div class="flex flex-1 flex-col">
          <div class="flex flex-1 flex-col items-center justify-center">
            <h2 class="font-display text-2xl text-harbor-blue text-center">Want to see it in action?</h2>
            <p class="font-body text-muted-slate text-center mt-3 px-6">Watch Simone walk you through the process. It takes about 9 minutes.</p>
            <div class="mx-6 mt-6 w-full max-w-sm px-6">
              <VideoCard variant="card" videoId={TEACHING_VIDEO_ID} title={TEACHING_VIDEO_TITLE} duration={TEACHING_VIDEO_DURATION} />
            </div>
          </div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} nextLabel="Continue" />
        </div>

      <!-- Step 4: Reminder Time -->
      {:else if currentStep === 4}
        <div class="flex flex-1 flex-col">
          <h2 class="font-display text-2xl text-harbor-blue text-center px-6 pt-6">When should we remind you?</h2>
          <p class="font-body text-muted-slate text-center mt-2 px-6">Choose a time that works for your daily reset</p>
          <div class="grid grid-cols-4 bg-mist-sage rounded-button p-1 mx-6 mt-8">
            {#each PRESETS as preset}
              {@const isActive = !isCustomMode && $onboardingStore.reminderTime === preset.value}
              <button
                onclick={() => { isCustomMode = false; onboardingStore.setReminderTime(preset.value); }}
                class="py-3 text-sm font-body font-medium rounded-button transition-colors {isActive ? 'bg-white text-harbor-blue shadow-card' : 'text-muted-slate'}"
              >
                {preset.label}
              </button>
            {/each}
            <button
              onclick={() => { isCustomMode = true; }}
              class="py-3 text-sm font-body font-medium rounded-button transition-colors {isCustomMode ? 'bg-white text-harbor-blue shadow-card' : 'text-muted-slate'}"
            >
              Custom
            </button>
          </div>
          {#if isCustomMode}
            <div class="mx-6 mt-4">
              <input
                type="time"
                value={$onboardingStore.reminderTime}
                onchange={(e) => onboardingStore.setReminderTime(e.currentTarget.value)}
                class="w-full px-4 py-3 rounded-button border border-mist-sage font-body text-ink-slate"
              />
            </div>
          {/if}
          <div class="flex-1"></div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} />
        </div>

      <!-- Step 5: Reminder Tone -->
      {:else if currentStep === 5}
        <div class="flex flex-1 flex-col">
          <h2 class="font-display text-2xl text-harbor-blue text-center px-6 pt-6">What tone feels right?</h2>
          <p class="font-body text-muted-slate text-center mt-2 px-6">We will use this tone for reminders and encouragement</p>
          <div class="mt-6 flex flex-col">
            {#each TONES as tone}
              {@const isSelected = $onboardingStore.reminderTone === tone.id}
              <button
                onclick={() => onboardingStore.setReminderTone(tone.id)}
                class="bg-white rounded-card shadow-card p-4 mx-6 mb-3 w-auto text-left flex items-center gap-4"
              >
                <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 {isSelected ? 'border-harbor-blue' : 'border-mist-sage'}">
                  {#if isSelected}
                    <div class="w-2.5 h-2.5 rounded-full bg-harbor-blue"></div>
                  {/if}
                </div>
                <div>
                  <p class="font-body font-semibold text-ink-slate">{tone.name}</p>
                  <p class="font-body text-sm text-muted-slate">{tone.description}</p>
                </div>
              </button>
            {/each}
          </div>
          <div class="flex-1"></div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} />
        </div>

      <!-- Step 6: Goal Selection -->
      {:else if currentStep === 6}
        <div class="flex flex-1 flex-col">
          <h2 class="font-display text-2xl text-harbor-blue text-center px-6 pt-6">What brings you here?</h2>
          <p class="font-body text-muted-slate text-center mt-2 px-6">Choose up to 2 goals (optional)</p>
          <div class="flex flex-wrap gap-3 justify-center px-6 mt-8">
            {#each GOALS as goal}
              {@const isSelected = $onboardingStore.goals.includes(goal)}
              {@const isDisabled = !isSelected && $onboardingStore.goals.length >= 2}
              <button
                onclick={() => onboardingStore.toggleGoal(goal)}
                disabled={isDisabled}
                class="px-4 py-2.5 rounded-chip font-body text-sm transition-colors {isSelected ? 'bg-harbor-blue text-white' : isDisabled ? 'bg-mist-sage/50 text-muted-slate/50 cursor-not-allowed' : 'bg-mist-sage text-ink-slate'}"
              >
                {goal}
              </button>
            {/each}
          </div>
          <div class="flex-1"></div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} />
        </div>

      <!-- Step 7: Privacy -->
      {:else if currentStep === 7}
        <div class="flex flex-1 flex-col">
          <h2 class="font-display text-2xl text-harbor-blue text-center px-6 pt-6">Your privacy matters</h2>
          <div class="bg-white rounded-card shadow-card p-6 mx-6 mt-6">
            <div class="flex flex-col gap-3">
              {#each PRIVACY_COMMITMENTS as commitment}
                <div class="flex gap-2 items-start">
                  <Shield size={16} class="text-sage-stone shrink-0 mt-0.5" />
                  <p class="font-body text-sm text-ink-slate">{commitment}</p>
                </div>
              {/each}
            </div>
          </div>
          <div class="flex items-center justify-between px-6 mt-6">
            <p class="font-body text-sm text-ink-slate pr-4">Share anonymous usage data to help improve the method</p>
            <button
              onclick={() => onboardingStore.setResearchDataOptIn(!$onboardingStore.researchDataOptIn)}
              class="relative w-12 h-7 rounded-full shrink-0 transition-colors {$onboardingStore.researchDataOptIn ? 'bg-harbor-blue' : 'bg-mist-sage'}"
              role="switch"
              aria-checked={$onboardingStore.researchDataOptIn}
            >
              <div
                class="absolute top-1 w-5 h-5 rounded-full bg-white shadow-card transition-all duration-200"
                style="left: {$onboardingStore.researchDataOptIn ? 26 : 4}px"
              ></div>
            </button>
          </div>
          <p class="font-body text-xs text-muted-slate px-6 mt-2">This helps Simone understand how the method is used. No personal data is ever collected.</p>
          <div class="flex-1"></div>
          <OnboardingNav onNext={() => onboardingStore.next()} onBack={() => onboardingStore.back()} onSkip={skipAll} showBack={true} nextLabel="Finish" />
        </div>

      <!-- Step 8: Notification Permission -->
      {:else if currentStep === 8}
        <div class="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <Bell class="w-12 h-12 text-harbor-blue mb-6" strokeWidth={1.5} />
          <h2 class="font-display text-[20px] font-semibold text-ink-slate mb-4">Stay gently reminded</h2>
          <p class="font-body text-base text-muted-slate mb-8 max-w-[280px]">We can send you one quiet reminder each day at your chosen time. Nothing else, ever.</p>
          <button onclick={allowNotifications} class="w-full max-w-[280px] py-3 bg-harbor-blue text-white font-body text-base rounded-button mb-3">Allow reminders</button>
          <button onclick={finish} class="font-body text-[13px] text-muted-slate">Not right now</button>
        </div>
      {/if}
    </div>
  {/key}

  {#if currentStep > 0}
    <ProgressDots total={9} current={currentStep} />
  {/if}
</div>
