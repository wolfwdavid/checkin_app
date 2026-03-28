<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { checkinStore } from '$lib/stores/checkin-store';
  import { METHOD_STEPS } from '$lib/content/method-steps';
  import { swipeable } from '$lib/actions/swipe';
  import ProgressBar from '$lib/components/checkin/ProgressBar.svelte';
  import GuidedStep from '$lib/components/checkin/GuidedStep.svelte';

  let hintVisible = $state(true);

  const currentStep = $derived($checkinStore.currentStep);
  const direction = $derived($checkinStore.direction);
  const responses = $derived($checkinStore.responses);

  function handleNext() {
    hintVisible = false;
    checkinStore.next();
  }

  $effect(() => {
    if (currentStep >= METHOD_STEPS.length) {
      goto(`${base}/checkin/complete/`, { replaceState: true });
    }
  });

  const step = $derived(
    currentStep < METHOD_STEPS.length ? METHOD_STEPS[currentStep] : METHOD_STEPS[METHOD_STEPS.length - 1],
  );
</script>

<div class="flex flex-col min-h-full">
  <ProgressBar total={7} current={currentStep} />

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
