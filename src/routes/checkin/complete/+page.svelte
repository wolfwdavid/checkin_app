<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { fade, scale, fly } from 'svelte/transition';
  import { fireBalloons } from '$lib/utils/celebration';
  import { getRandomQuote } from '$lib/content/wisdom-quotes';

  const quote = getRandomQuote();

  onMount(() => {
    fireBalloons();
  });
</script>

<div class="px-5 py-8 flex flex-col items-center justify-center min-h-[70vh] gap-6">
  <div class="text-center" in:scale={{ start: 0.8, duration: 500 }}>
    <h1 class="font-display text-3xl text-harbor-blue mb-2">
      You did it!
    </h1>
  </div>

  <div class="text-center max-w-sm mx-auto" in:fly={{ y: 10, duration: 500, delay: 400 }}>
    <p class="font-body text-lg text-ink-slate italic">
      &ldquo;{quote.text}&rdquo;
    </p>
    <p class="text-sm text-muted-slate mt-2">
      &mdash; {quote.source}
    </p>
  </div>

  <div class="w-full flex flex-col gap-3 mt-4" in:fade={{ duration: 400, delay: 800 }}>
    <button
      onclick={() => goto(`${base}/checkin/confirm/`)}
      class="w-full py-4 rounded-card bg-harbor-blue text-white font-display text-lg"
    >
      Save my reflection
    </button>
    <button
      onclick={() => goto(`${base}/`)}
      class="w-full py-3 rounded-card border-2 border-harbor-blue text-harbor-blue font-display text-base"
    >
      Back to Home
    </button>
    <button
      onclick={() => goto(`${base}/checkin/`)}
      class="w-full py-2 text-harbor-blue font-body text-sm underline"
    >
      Do another check-in
    </button>
  </div>
</div>
