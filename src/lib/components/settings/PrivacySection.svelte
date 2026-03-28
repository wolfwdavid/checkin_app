<script lang="ts">
  import { ChevronDown } from 'lucide-svelte';
  import { slide } from 'svelte/transition';
  import { useLiveQuery } from '$lib/hooks/dexie.svelte';
  import { db } from '$lib/db/database';
  import { NO_COLLECTION_LIST } from '$lib/content/privacy-details';
  import Toggle from './Toggle.svelte';

  let expanded = $state(false);

  const researchPref = useLiveQuery(() => db.preferences.get('researchDataOptIn'));
  let researchOptIn = $derived((researchPref.value?.value as boolean) ?? false);

  async function handleResearchToggle(checked: boolean) {
    await db.preferences.put({ key: 'researchDataOptIn', value: checked });
  }
</script>

<button
  type="button"
  onclick={() => (expanded = !expanded)}
  aria-label={expanded ? 'Hide privacy details' : 'Show privacy details'}
  class="flex items-center justify-between w-full min-h-[48px] py-3"
>
  <span class="font-body text-base text-ink-slate">What we never collect</span>
  <span
    class="transition-transform duration-200 ease-in-out {expanded ? 'rotate-180' : 'rotate-0'}"
  >
    <ChevronDown class="h-5 w-5 text-muted-slate" />
  </span>
</button>

{#if expanded}
  <div transition:slide={{ duration: 200 }} class="overflow-hidden">
    <ul class="list-disc pl-5 pb-3 space-y-1">
      {#each NO_COLLECTION_LIST as item}
        <li class="font-body text-base text-ink-slate">{item}</li>
      {/each}
    </ul>
  </div>
{/if}

<Toggle
  label="Anonymous research data"
  description="Share anonymized usage patterns to help improve the method"
  checked={researchOptIn}
  onChange={handleResearchToggle}
/>
