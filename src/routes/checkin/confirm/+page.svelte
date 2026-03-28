<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { fade } from 'svelte/transition';
  import { checkinStore } from '$lib/stores/checkin-store';
  import { saveGuidedCheckIn } from '$lib/utils/checkin-persistence';
  import { get } from 'svelte/store';

  const contentment = Number(page.url.searchParams.get('contentment')) || 3;
  const focus = Number(page.url.searchParams.get('focus')) || 3;

  let note = $state('');
  let saving = $state(false);
  let saved = $state(false);

  async function handleSave() {
    saving = true;
    const storeState = get(checkinStore);
    const responsesArray = Array.from(storeState.responses.values());
    await saveGuidedCheckIn(responsesArray, contentment, focus, note || undefined);
    checkinStore.reset();
    saved = true;
    setTimeout(() => goto(`${base}/`), 1500);
  }

  function handleSkip() {
    checkinStore.reset();
    goto(`${base}/`);
  }
</script>

<div class="px-5 py-6 flex flex-col items-center gap-6">
  <h2 class="font-display text-xl text-harbor-blue">
    Your reflection
  </h2>

  <div class="flex gap-8">
    <div class="text-center">
      <p class="text-3xl font-display text-harbor-blue">{contentment}</p>
      <p class="text-sm text-muted-slate">Contentment</p>
    </div>
    <div class="text-center">
      <p class="text-3xl font-display text-harbor-blue">{focus}</p>
      <p class="text-sm text-muted-slate">Focus</p>
    </div>
  </div>

  <div class="w-full">
    <label for="reflection-note" class="block text-sm text-muted-slate mb-1">
      Anything to add?
    </label>
    <textarea
      id="reflection-note"
      bind:value={note}
      placeholder="A thought, a feeling, a word..."
      class="w-full p-3 rounded-card border border-mist-sage bg-white text-ink-slate font-body text-base resize-none"
      rows="3"
    ></textarea>
  </div>

  {#if saved}
    <p class="text-sm text-harbor-blue font-body" in:fade>
      Saved privately on your device
    </p>
  {:else}
    <button
      onclick={handleSave}
      disabled={saving}
      class="w-full py-4 rounded-card bg-harbor-blue text-white font-display text-lg disabled:opacity-60"
    >
      {saving ? 'Saving...' : 'Save'}
    </button>
    <button
      onclick={handleSkip}
      class="text-muted-slate font-body text-sm underline"
    >
      Skip
    </button>
  {/if}
</div>
