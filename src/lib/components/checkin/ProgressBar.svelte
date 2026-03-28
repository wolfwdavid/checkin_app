<script lang="ts">
  interface Props {
    total: number;
    current: number;
  }

  let { total, current }: Props = $props();

  let widthPercent = $derived(
    total > 1
      ? `${(Math.min(current, total - 1) / (total - 1)) * 100}%`
      : '0%'
  );
</script>

<div class="relative flex items-center justify-between px-2 py-4">
  <!-- Background line -->
  <div class="absolute left-2 right-2 top-1/2 h-0.5 -translate-y-1/2 bg-mist-sage"></div>
  <!-- Completed line overlay -->
  <div
    class="absolute left-2 top-1/2 h-0.5 -translate-y-1/2 bg-harbor-blue transition-all duration-300"
    style="width: {widthPercent}"
  ></div>
  <!-- Dots -->
  {#each Array.from({ length: total }, (_, i) => i) as i}
    {@const isCompleted = i < current}
    {@const isCurrent = i === current}
    <div
      class="relative z-10 rounded-full transition-all duration-300 {isCurrent
        ? 'h-3 w-3 bg-harbor-blue ring-2 ring-harbor-blue/30'
        : isCompleted
          ? 'h-2 w-2 bg-harbor-blue'
          : 'h-2 w-2 bg-mist-sage'}"
    ></div>
  {/each}
</div>
