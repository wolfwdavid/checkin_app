<script lang="ts">
  import type { ContentmentLog } from '$lib/db/database';

  interface Props {
    contentment: ContentmentLog | undefined;
  }

  let { contentment }: Props = $props();
</script>

<div class="rounded-card bg-white p-4 shadow-card">
  <p class="mb-2 font-heading text-sm text-harbor-blue">
    Today&apos;s Contentment
  </p>
  {#if contentment}
    <div class="flex items-baseline gap-6">
      <div class="flex flex-col items-center">
        <span class="font-heading text-3xl text-harbor-blue">
          {contentment.level}
        </span>
        <span class="text-xs text-muted-slate">Contentment</span>
      </div>
      {#if contentment.focus != null}
        <div class="flex flex-col items-center">
          <span class="font-heading text-3xl text-harbor-blue">
            {contentment.focus}
          </span>
          <span class="text-xs text-muted-slate">Focus</span>
        </div>
      {/if}
    </div>
  {:else}
    <p class="text-sm text-muted-slate">
      Complete a check-in to see your score
    </p>
  {/if}
</div>
