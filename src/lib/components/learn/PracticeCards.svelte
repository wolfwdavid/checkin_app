<script lang="ts">
  import { HeartPulse, Repeat, Activity } from 'lucide-svelte';
  import { WHY_PRACTICE_HELPS } from '$lib/content/learn-content';

  const iconMap: Record<string, typeof HeartPulse> = {
    'heart-pulse': HeartPulse,
    repeat: Repeat,
    activity: Activity,
  };
</script>

<div class="space-y-4">
  {#each WHY_PRACTICE_HELPS as card (card.title)}
    {@const Icon = iconMap[card.iconKey]}
    <div class="rounded-card bg-white p-5 shadow-card">
      {#if Icon}
        <Icon size={24} class="mb-2 text-sage-stone" />
      {/if}
      <h3 class="font-heading text-xl font-semibold text-ink-slate">
        {card.title}
      </h3>
      <p class="mt-1 font-body text-base leading-relaxed text-muted-slate">
        {card.body}
      </p>
    </div>
  {/each}
</div>
