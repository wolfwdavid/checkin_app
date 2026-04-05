<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { get } from 'svelte/store';
  import { checkinStore } from '$lib/stores/checkin-store';

  let gridEl: HTMLDivElement;

  // Read saved positions from the first grid
  const initial = get(checkinStore);

  // "Just REAL" — keep position from first grid, still draggable
  let realX = $state(initial.justRealPosition?.x ?? 0.7);
  let realY = $state(initial.justRealPosition?.y ?? 0.22);

  // Previous "Now State" shown as a read-only ghost marker
  const prevNowX = initial.nowStatePosition?.x ?? null;
  const prevNowY = initial.nowStatePosition?.y ?? null;

  // Draggable "New State" (post check-in)
  let newX = $state(0.5);
  let newY = $state(0.5);
  let newMoved = $state(false);

  let activeTarget: 'real' | 'new' | null = $state(null);

  // Derive values from "New State" position
  let values = $derived.by(() => {
    if (!newMoved) return null;
    const focus = Math.round(newX * 49) + 1;
    const contentment = Math.round((1 - newY) * 49) + 1;
    return { contentment, focus };
  });

  function handlePointerDown(e: PointerEvent) {
    const rect = gridEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const distReal = Math.hypot(px - realX, py - realY);
    const distNew = Math.hypot(px - newX, py - newY);

    if (distNew < 0.15 && distNew <= distReal) {
      activeTarget = 'new';
      gridEl.setPointerCapture(e.pointerId);
    } else if (distReal < 0.15) {
      activeTarget = 'real';
      gridEl.setPointerCapture(e.pointerId);
    }
  }

  function handlePointerMove(e: PointerEvent) {
    if (!activeTarget) return;
    const rect = gridEl.getBoundingClientRect();
    const x = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));

    if (activeTarget === 'real') {
      realX = x;
      realY = y;
    } else {
      newX = x;
      newY = y;
      newMoved = true;
    }
  }

  function handlePointerUp() {
    activeTarget = null;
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
    <p><span class="font-bold">3. Drop "New State"</span> — where you are post check-in</p>
  </div>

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

    <!-- Previous "Now State" marker (faded, non-interactive) -->
    {#if prevNowX !== null && prevNowY !== null}
      <div
        class="absolute z-10 pointer-events-none opacity-40"
        style="left: {prevNowX * 100}%; top: {prevNowY * 100}%; transform: translate(-50%, -50%)"
      >
        <div class="fluffy-cloud"></div>
        <div class="relative font-display font-bold text-ink-slate text-center leading-tight">
          <span class="text-sm">Now</span><br />
          <span class="text-lg tracking-wide">State</span>
        </div>
      </div>
    {/if}

    <!-- Draggable "Just REAL" with white cloud -->
    <div
      class="draggable absolute z-20 pointer-events-none"
      style="left: {realX * 100}%; top: {realY * 100}%; transform: translate(-50%, -50%)"
    >
      <div class="fluffy-cloud"></div>
      <div class="relative font-display font-bold text-ink-slate text-center leading-tight">
        <span class="text-sm">Just</span><br />
        <span class="text-lg tracking-wide">REAL</span>
      </div>
    </div>

    <!-- Draggable "New State" post check-in -->
    <div
      class="draggable absolute z-20 pointer-events-none"
      style="left: {newX * 100}%; top: {newY * 100}%; transform: translate(-50%, -50%)"
    >
      <div class="fluffy-cloud"></div>
      <div class="relative font-display font-bold text-ink-slate text-center leading-tight">
        <span class="text-sm">New</span><br />
        <span class="text-lg tracking-wide">State</span>
      </div>
    </div>
  </div>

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

<style>
  .draggable {
    transition: left 0.05s linear, top 0.05s linear;
  }

  .fluffy-cloud {
    position: absolute;
    inset: -42px;
    pointer-events: none;
  }

  .fluffy-cloud::before,
  .fluffy-cloud::after {
    content: '';
    position: absolute;
    border-radius: 50%;
  }

  .fluffy-cloud::before {
    inset: 4px;
    background:
      radial-gradient(ellipse 70% 55% at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.5) 45%, transparent 70%),
      radial-gradient(circle 28px at 25% 35%, rgba(255,255,255,0.85) 0%, transparent 65%),
      radial-gradient(circle 28px at 75% 35%, rgba(255,255,255,0.85) 0%, transparent 65%),
      radial-gradient(circle 24px at 20% 60%, rgba(255,255,255,0.7) 0%, transparent 60%),
      radial-gradient(circle 24px at 80% 60%, rgba(255,255,255,0.7) 0%, transparent 60%),
      radial-gradient(circle 30px at 50% 25%, rgba(255,255,255,0.8) 0%, transparent 60%),
      radial-gradient(circle 22px at 40% 70%, rgba(255,255,255,0.6) 0%, transparent 55%),
      radial-gradient(circle 22px at 60% 70%, rgba(255,255,255,0.6) 0%, transparent 55%);
    filter: blur(3px);
  }

  .fluffy-cloud::after {
    inset: -4px;
    background:
      radial-gradient(ellipse 80% 65% at 50% 50%, rgba(255,255,255,0.4) 0%, transparent 60%),
      radial-gradient(circle 34px at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 55%),
      radial-gradient(circle 34px at 70% 40%, rgba(255,255,255,0.3) 0%, transparent 55%);
    filter: blur(8px);
  }
</style>
