<script lang="ts">
  import { formatDistanceToNow } from 'date-fns';
  import type { CheckIn } from '$lib/db/database';

  interface Props {
    lastCheckIn: CheckIn | undefined;
  }

  let { lastCheckIn }: Props = $props();

  let timeAgo = $derived(
    lastCheckIn
      ? formatDistanceToNow(new Date(lastCheckIn.completedAt), { addSuffix: true })
      : ''
  );

  let typeLabel = $derived(
    lastCheckIn?.type === 'guided' ? 'Guided' : 'Quick Log'
  );
</script>

<div class="rounded-card bg-white p-4 shadow-card">
  <p class="mb-2 font-heading text-sm text-harbor-blue">
    Last Check-In
  </p>
  {#if lastCheckIn}
    <div>
      <p class="text-sm text-ink-slate">
        {timeAgo}
      </p>
      <p class="mt-1 text-xs text-muted-slate">
        {typeLabel}
      </p>
    </div>
  {:else}
    <p class="text-sm text-muted-slate">
      You haven&apos;t checked in yet &mdash; no rush!
    </p>
  {/if}
</div>
