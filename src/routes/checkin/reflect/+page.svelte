<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { scale } from 'svelte/transition';
  import { checkinStore } from '$lib/stores/checkin-store';

  let gridEl: HTMLDivElement;
  let tapPosition = $state<{ x: number; y: number } | null>(null);
  let values = $state<{ contentment: number; focus: number } | null>(null);

  // Draggable "Just REAL" state
  let realX = $state(0.7);
  let realY = $state(0.22);
  let dragging = $state(false);

  let lastTapTime = 0;

  function handlePointerDown(e: PointerEvent) {
    const rect = gridEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    // Check if near "Just REAL" — start drag
    if (Math.abs(px - realX) < 0.15 && Math.abs(py - realY) < 0.15) {
      dragging = true;
      gridEl.setPointerCapture(e.pointerId);
      return;
    }

    // Double tap detection
    const now = Date.now();
    if (now - lastTapTime < 350) {
      placeMarker(e);
    }
    lastTapTime = now;
  }

  function handlePointerMove(e: PointerEvent) {
    if (!dragging) return;
    const rect = gridEl.getBoundingClientRect();
    realX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    realY = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
  }

  function handlePointerUp() {
    dragging = false;
  }

  function placeMarker(e: PointerEvent) {
    const rect = gridEl.getBoundingClientRect();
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
  <h2 class="font-heading text-xl text-harbor-blue text-center">
    Drag how you feel. Double-tap to check in.
  </h2>

  <div
    bind:this={gridEl}
    class="w-full aspect-square rounded-2xl overflow-hidden relative cursor-pointer select-none shadow-lg touch-none"
    style="background: linear-gradient(160deg, #5a8da6 0%, #3E6178 40%, #345568 70%, #2b4757 100%)"
    role="button"
    tabindex="0"
    onpointerdown={handlePointerDown}
    onpointermove={handlePointerMove}
    onpointerup={handlePointerUp}
    onpointercancel={handlePointerUp}
  >
    <!-- UP / DOWN labels -->
    <span class="absolute top-3 left-1/2 -translate-x-1/2 font-display text-sm font-bold text-white/80">UP</span>
    <span class="absolute bottom-3 left-1/2 -translate-x-1/2 font-display text-sm font-bold text-white/80">DOWN</span>

    <!-- Axis labels -->
    <span class="absolute left-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">
      Muted
    </span>
    <span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">
      Regulated
    </span>
    <span class="absolute right-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">
      Loud
    </span>

    <!-- Draggable "Just REAL" with white cloud -->
    <div
      class="just-real absolute z-20 pointer-events-none"
      style="left: {realX * 100}%; top: {realY * 100}%; transform: translate(-50%, -50%)"
    >
      <div class="cloud"></div>
      <div class="relative font-display font-bold text-ink-slate text-center leading-tight">
        <span class="text-sm">Just</span><br />
        <span class="text-lg tracking-wide">REAL</span>
      </div>
    </div>

    <!-- Double-tap marker -->
    {#if tapPosition && values}
      <div
        class="absolute w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg z-10"
        style="left: {tapPosition.x - 20}px; top: {tapPosition.y - 20}px"
        in:scale={{ start: 0, duration: 200 }}
      >
        <span class="text-harbor-blue text-xs font-display font-bold">
          {values.contentment}/{values.focus}
        </span>
      </div>
    {/if}
  </div>

  {#if values}
    <div class="text-center text-sm text-muted-slate">
      Energy: {values.contentment}/5 &middot; Intensity: {values.focus}/5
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

<style>
  .just-real {
    transition: left 0.05s linear, top 0.05s linear;
  }

  .cloud {
    position: absolute;
    inset: -18px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 50%, transparent 70%);
    filter: blur(6px);
    pointer-events: none;
  }
</style>
