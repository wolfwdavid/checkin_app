<script lang="ts">
  import { ChevronLeft } from 'lucide-svelte';

  interface Props {
    onNext: () => void;
    onBack: () => void;
    onSkip: () => void;
    showBack: boolean;
    nextLabel?: string;
  }

  let {
    onNext,
    onBack,
    onSkip,
    showBack,
    nextLabel = 'Continue',
  }: Props = $props();
</script>

<div
  class="px-6 pb-6"
  style="padding-bottom: max(1.5rem, env(safe-area-inset-bottom))"
>
  <div class="mb-3 flex justify-end">
    <button
      onclick={onSkip}
      class="font-body text-sm text-muted-slate underline"
    >
      Skip
    </button>
  </div>
  <div class="flex items-center justify-between">
    <button
      onclick={onBack}
      class="flex items-center gap-1 font-body text-muted-slate {!showBack
        ? 'pointer-events-none opacity-0'
        : ''}"
      aria-hidden={!showBack}
      tabindex={showBack ? 0 : -1}
    >
      <ChevronLeft size={18} />
      <span>Back</span>
    </button>
    <button
      onclick={onNext}
      class="rounded-button bg-harbor-blue px-6 py-3 font-body font-medium text-white"
    >
      {nextLabel}
    </button>
  </div>
</div>
