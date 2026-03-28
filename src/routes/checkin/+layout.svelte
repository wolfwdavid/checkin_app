<script lang="ts">
  import { onMount } from 'svelte';
  import { checkinStore } from '$lib/stores/checkin-store';

  let { children } = $props();

  onMount(() => {
    checkinStore.reset();
  });
</script>

{@render children()}
