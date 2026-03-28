<script lang="ts">
  interface Props {
    total: number;
    current: number;
  }

  let { total, current }: Props = $props();
</script>

<div class="flex justify-center gap-2 py-4">
  {#each Array.from({ length: total }, (_, i) => i) as i}
    <div
      class="h-2 w-2 rounded-full transition-colors duration-300 {i === current
        ? 'bg-harbor-blue'
        : 'bg-mist-sage'}"
    ></div>
  {/each}
</div>
