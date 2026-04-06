<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { X } from 'lucide-svelte';

  interface Props {
    isOpen: boolean;
    videoId: string;
    onClose: () => void;
  }

  let { isOpen = $bindable(), videoId, onClose }: Props = $props();

  $effect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  });

  function handleBackdropClick() {
    onClose();
  }

  function handleContentClick(e: MouseEvent) {
    e.stopPropagation();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') onClose();
  }
</script>

{#if isOpen}
  <div
    role="dialog"
    aria-modal="true"
    aria-label="Video player"
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink-slate/60 p-4"
    transition:fade={{ duration: 200 }}
    onclick={handleBackdropClick}
    onkeydown={handleKeydown}
    tabindex="-1"
  >
    <div
      class="relative w-full max-w-lg overflow-hidden rounded-modal bg-white"
      transition:scale={{ duration: 200, start: 0.9 }}
      onclick={handleContentClick}
      role="document"
    >
      <button
        onclick={onClose}
        class="absolute right-2 top-2 z-10 p-2 text-muted-slate"
        aria-label="Close video"
      >
        <X size={20} />
      </button>
      <div class="aspect-video w-full">
        <iframe
          src="https://www.youtube-nocookie.com/embed/{videoId}?autoplay=1"
          title="C.H.E.C.K.-I.N. Method"
          class="h-full w-full"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </div>
{/if}
