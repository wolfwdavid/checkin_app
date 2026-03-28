<script lang="ts">
  import { Play } from 'lucide-svelte';
  import VideoModal from '$lib/components/video/VideoModal.svelte';

  interface Props {
    variant: 'card' | 'button';
    videoId: string;
    title?: string;
    duration?: string;
  }

  let { variant, videoId, title, duration }: Props = $props();

  let isOpen = $state(false);
</script>

{#if variant === 'button'}
  <button
    onclick={() => (isOpen = true)}
    class="font-body font-medium text-harbor-blue underline"
  >
    Watch the video
  </button>
  <VideoModal bind:isOpen {videoId} onClose={() => (isOpen = false)} />
{:else}
  <button
    onclick={() => (isOpen = true)}
    class="w-full overflow-hidden rounded-card bg-white text-left shadow-card"
  >
    <div class="relative aspect-video">
      <img
        src="https://i.ytimg.com/vi/{videoId}/hqdefault.jpg"
        alt={title || 'Watch Simone explain the method'}
        class="h-full w-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
          <Play size={24} class="ml-1 text-harbor-blue" />
        </div>
      </div>
      {#if duration}
        <span class="absolute bottom-2 right-2 rounded bg-ink-slate/80 px-2 py-0.5 text-xs text-white">
          {duration}
        </span>
      {/if}
    </div>
    <div class="p-4">
      <p class="font-body text-sm text-muted-slate">
        {title || 'Watch Simone explain the method'}
      </p>
    </div>
  </button>
  <VideoModal bind:isOpen {videoId} onClose={() => (isOpen = false)} />
{/if}
