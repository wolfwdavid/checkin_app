<script lang="ts">
  import { X } from 'lucide-svelte';
  import { dailyPromptStore } from '$lib/stores/daily-prompt-store';

  let dismissed = $state(false);
</script>

{#if $dailyPromptStore.skippedToday && !dismissed}
  <div class="flex items-center justify-between rounded-card bg-mist-sage px-4 py-3 mb-4">
    <button
      type="button"
      onclick={() => dailyPromptStore.open()}
      class="font-body text-[13px] text-muted-slate"
    >
      Daily check-in skipped &mdash; tap to open
    </button>
    <button
      type="button"
      onclick={() => (dismissed = true)}
      aria-label="Dismiss banner"
      class="ml-2 text-muted-slate"
    >
      <X size={16} />
    </button>
  </div>
{/if}
