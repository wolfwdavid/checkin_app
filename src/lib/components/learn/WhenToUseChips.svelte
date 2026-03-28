<script lang="ts">
  import { WHEN_TO_USE } from '$lib/content/learn-content';
</script>

<div class="flex flex-wrap gap-2">
  {#each WHEN_TO_USE as label (label)}
    <span class="rounded-full bg-mist-sage px-4 py-2 font-body text-[13px] text-ink-slate">
      {label}
    </span>
  {/each}
</div>
