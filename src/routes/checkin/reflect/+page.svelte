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
    class="w-full aspect-square rounded-2xl overflow-hidden relative cursor-pointer select-none shadow-lg"
    style="background: linear-gradient(160deg, #d6e6f5 0%, #a8c8e8 40%, #8bb8de 70%, #7aaed4 100%)"
    role="button"
    tabindex="0"
    onpointerdown={handleTap}
  >
    <!-- UP / DOWN labels -->
    <span class="absolute top-3 left-1/2 -translate-x-1/2 font-display text-sm font-bold text-ink-slate/80">UP</span>
    <span class="absolute bottom-3 left-1/2 -translate-x-1/2 font-display text-sm font-bold text-ink-slate/80">DOWN</span>

    <!-- Axis labels -->
    <span class="absolute left-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-ink-slate/80">
      Muted
    </span>
    <span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm font-bold text-ink-slate/80">
      Regulated
    </span>
    <span class="absolute right-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-ink-slate/80">
      Loud
    </span>

    <!-- Floating "Just REAL" -->
    <div class="just-real absolute font-display font-bold text-ink-slate text-center leading-tight">
      <span class="text-sm">Just</span><br />
      <span class="text-lg tracking-wide">REAL</span>
    </div>

    <!-- Tap indicator -->
    {#if tapPosition && values}
      <div
        class="absolute w-10 h-10 rounded-full bg-harbor-blue flex items-center justify-center shadow-lg z-10"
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
    top: 18%;
    right: 15%;
    animation: float 8s ease-in-out infinite;
    filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 24px rgba(255, 255, 255, 0.5));
  }

  @keyframes float {
    0% { transform: translate(0, 0); }
    25% { transform: translate(-12px, 8px); }
    50% { transform: translate(6px, 16px); }
    75% { transform: translate(10px, -4px); }
    100% { transform: translate(0, 0); }
  }
</style>
