<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { get } from 'svelte/store';
  import { checkinStore } from '$lib/stores/checkin-store';
  import EmotionGrid from '$lib/components/checkin/EmotionGrid.svelte';

  const initial = get(checkinStore);

  let grid: EmotionGrid;
  let moved = $state(false);

  const clouds = [
    { label: ['Just', 'REAL'] as [string, string], initialX: initial.justRealPosition?.x ?? 0.7, initialY: initial.justRealPosition?.y ?? 0.22, draggable: true },
    ...(initial.nowStatePosition ? [{ label: ['Now', 'State'] as [string, string], initialX: initial.nowStatePosition.x, initialY: initial.nowStatePosition.y, draggable: false, faded: true }] : []),
    { label: ['New', 'State'] as [string, string], initialX: 0.5, initialY: 0.5, draggable: true },
  ];

  const newStateIndex = initial.nowStatePosition ? 2 : 1;

  let values = $derived.by(() => {
    if (!moved || !grid) return null;
    const pos = grid.getPosition(newStateIndex);
    const focus = Math.round(pos.x * 49) + 1;
    const contentment = Math.round((1 - pos.y) * 49) + 1;
    return { contentment, focus };
  });

  function handlePositionChange(index: number) {
    if (index === newStateIndex) moved = true;
  }

  function handleContinue() {
    if (!values) return;
    checkinStore.setContentment(values.contentment, values.focus);
    goto(`${base}/checkin/overview/`);
  }
</script>

<div class="px-5 py-6 flex flex-col gap-4">
  <h2 class="font-heading text-xl text-harbor-blue text-center">
    How do you feel after checking in?
  </h2>

  <div class="rounded-card bg-white/60 px-4 py-3 text-xs text-ink-slate space-y-1.5 font-body">
    <p><span class="font-bold">Just REAL</span> — your most aligned wish state</p>
    <p><span class="font-bold">Now State</span> (faded) — where you started, before check-in</p>
    <p><span class="font-bold">Drop "New State"</span> — where you are post check-in</p>
  </div>

  <EmotionGrid bind:this={grid} {clouds} onPositionChange={handlePositionChange} />

  {#if values}
    <div class="text-center text-sm text-muted-slate">
      Energy: {values.contentment}/50 &middot; Intensity: {values.focus}/50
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
