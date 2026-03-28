<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    children: Snippet;
  }

  let { title, children }: Props = $props();
</script>

<section>
  <h2 class="text-[13px] font-semibold text-harbor-blue uppercase tracking-wide mb-2 px-1">
    {title}
  </h2>
  <div class="rounded-card bg-white shadow-card divide-y divide-mist-sage px-4">
    {@render children()}
  </div>
</section>
