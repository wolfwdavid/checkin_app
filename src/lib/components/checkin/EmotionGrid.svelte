<script lang="ts">
  interface CloudItem {
    label: [string, string];
    initialX: number;
    initialY: number;
    draggable: boolean;
    faded?: boolean;
  }

  interface Props {
    clouds: CloudItem[];
    onPositionChange?: (index: number, x: number, y: number) => void;
  }

  let { clouds, onPositionChange }: Props = $props();

  let gridEl: HTMLDivElement;

  // Track positions reactively
  let positions = $state(clouds.map(c => ({ x: c.initialX, y: c.initialY })));
  let activeIndex: number | null = $state(null);

  export function getPosition(index: number) {
    return positions[index];
  }

  function handlePointerDown(e: PointerEvent) {
    const rect = gridEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    let closest = -1;
    let closestDist = Infinity;

    for (let i = 0; i < clouds.length; i++) {
      if (!clouds[i].draggable) continue;
      const dist = Math.hypot(px - positions[i].x, py - positions[i].y);
      if (dist < 0.15 && dist < closestDist) {
        closest = i;
        closestDist = dist;
      }
    }

    if (closest >= 0) {
      activeIndex = closest;
      gridEl.setPointerCapture(e.pointerId);
    }
  }

  function handlePointerMove(e: PointerEvent) {
    if (activeIndex === null) return;
    const rect = gridEl.getBoundingClientRect();
    const x = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
    positions[activeIndex] = { x, y };
    onPositionChange?.(activeIndex, x, y);
  }

  function handlePointerUp() {
    activeIndex = null;
  }
</script>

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
  <span class="absolute left-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">Muted</span>
  <span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">Regulated</span>
  <span class="absolute right-6 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-white/80">Loud</span>

  <!-- Cloud items -->
  {#each clouds as cloud, i}
    <div
      class="absolute z-20 pointer-events-none draggable {cloud.faded ? 'opacity-40' : ''}"
      style="left: {positions[i].x * 100}%; top: {positions[i].y * 100}%; transform: translate(-50%, -50%)"
    >
      <div class="fluffy-cloud"></div>
      <div class="relative font-display font-bold text-ink-slate text-center leading-tight">
        <span class="text-sm">{cloud.label[0]}</span><br />
        <span class="text-lg tracking-wide">{cloud.label[1]}</span>
      </div>
    </div>
  {/each}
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
