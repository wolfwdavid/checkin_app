<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { scale } from 'svelte/transition';
  import { checkinStore } from '$lib/stores/checkin-store';

  let tapPosition = $state<{ x: number; y: number } | null>(null);
  let values = $state<{ contentment: number; focus: number } | null>(null);

  function handleTap(e: PointerEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    const focus = Math.round(x * 4) + 1;
    const contentment = Math.round(y * 4) + 1;
    tapPosition = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    values = { contentment, focus };
  }

  function handleContinue() {
    if (!values) return;
    checkinStore.setContentment(values.contentment, values.focus);
    goto(`${base}/checkin/overview/`);
  }
</script>

<div class="px-5 py-6 flex flex-col gap-4">
  <h2 class="font-display text-xl text-harbor-blue text-center">
    Tap where you are right now
  </h2>

  <div
    class="w-full aspect-square rounded-card overflow-hidden relative cursor-pointer select-none"
    style="background: linear-gradient(135deg, #B8D4E3 0%, #E8D5B7 100%)"
    role="button"
    tabindex="0"
    onpointerdown={handleTap}
  >
    <span class="absolute top-2 right-3 text-xs text-muted-slate/70">
      Centered + Focused
    </span>
    <span class="absolute bottom-2 left-3 text-xs text-muted-slate/70">
      Low
    </span>

    <span
      class="absolute left-1 top-1/2 -translate-y-1/2 text-xs text-muted-slate/70"
      style="writing-mode: vertical-lr; transform: rotate(180deg) translateX(50%)"
    >
      Contentment
    </span>

    <span class="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-slate/70">
      Focus
    </span>

    {#if tapPosition && values}
      <div
        class="absolute w-10 h-10 rounded-full bg-harbor-blue flex items-center justify-center shadow-lg"
        style="left: {tapPosition.x - 20}px; top: {tapPosition.y - 20}px"
        in:scale={{ start: 0, duration: 200 }}
      >
        <span class="text-white text-xs font-display font-bold">
          {values.contentment}/{values.focus}
        </span>
      </div>
    {/if}
  </div>

  {#if values}
    <div class="text-center text-sm text-muted-slate">
      Contentment: {values.contentment}/5 &middot; Focus: {values.focus}/5
    </div>
  {/if}

  <button
    onclick={handleContinue}
    disabled={!values}
    class="w-full py-4 rounded-card bg-harbor-blue text-white font-display text-lg disabled:opacity-40 disabled:cursor-not-allowed"
  >
    Continue
  </button>
</div>
