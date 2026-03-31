<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { checkinStore } from '$lib/stores/checkin-store';
  import { METHOD_STEPS } from '$lib/content/method-steps';
  import { useUnlockedStepCount } from '$lib/hooks/checkin-data.svelte';
  import { swipeable } from '$lib/actions/swipe';
  import ProgressBar from '$lib/components/checkin/ProgressBar.svelte';
  import GuidedStep from '$lib/components/checkin/GuidedStep.svelte';

  let hintVisible = $state(true);

  const unlocked = useUnlockedStepCount();

  // Steps available this session: if all 7 unlocked, show full flow.
  // Otherwise show only the next step to learn.
  const sessionSteps = $derived.by(() => {
    const count = unlocked.value ?? 0;
    if (count >= 7) return METHOD_STEPS;
    // Next step to learn is at index = count (0-based)
    return [METHOD_STEPS[count]];
  });

  const currentStep = $derived($checkinStore.currentStep);
  const direction = $derived($checkinStore.direction);
  const responses = $derived($checkinStore.responses);

  function handleNext() {
    hintVisible = false;
    checkinStore.next();
  }

  $effect(() => {
    if (currentStep >= sessionSteps.length) {
      goto(`${base}/checkin/complete/`, { replaceState: true });
    }
  });

  const step = $derived(
    currentStep < sessionSteps.length
      ? sessionSteps[currentStep]
      : sessionSteps[sessionSteps.length - 1],
  );
</script>

<div class="flex flex-col min-h-full">
  <ProgressBar total={sessionSteps.length} current={currentStep} />

  {#key currentStep}
    <div
      class="flex-1"
      style="touch-action: pan-y"
      in:fly={{ x: direction > 0 ? 100 : -100, duration: 250 }}
      out:fly={{ x: direction > 0 ? -100 : 100, duration: 250 }}
      use:swipeable={{ onNext: handleNext, onBack: () => checkinStore.back() }}
    >
      <GuidedStep
        {step}
        response={responses.get(step.id)}
        onResponseChange={(r) => checkinStore.setResponse(step.id, r)}
      />
    </div>
  {/key}

  {#if step.inputType === 'none' && hintVisible}
    <p class="text-center text-xs text-muted-slate pb-4 animate-pulse">
      Tap anywhere to continue
    </p>
  {/if}
</div>
