<script lang="ts">
  import { fade, scale } from 'svelte/transition';

  interface Props {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
  }

  let { isOpen, onClose, onConfirm }: Props = $props();
</script>

{#if isOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink-slate/30"
    role="presentation"
    transition:fade={{ duration: 200 }}
    onclick={onClose}
    onkeydown={(e) => e.key === 'Escape' && onClose()}
  >
    <div
      role="alertdialog"
      aria-labelledby="delete-heading"
      aria-describedby="delete-body"
      class="mx-4 max-w-sm rounded-[20px] bg-white p-6"
      transition:scale={{ start: 0.95, duration: 200 }}
      onclick={(e) => e.stopPropagation()}
      onkeydown={() => {}}
    >
      <h2 id="delete-heading" class="font-heading text-xl text-ink-slate">
        Delete all data?
      </h2>
      <p id="delete-body" class="mt-3 text-muted-slate">
        This will permanently erase all your check-ins, contentment logs, and preferences. You
        will start fresh as a new user. This cannot be undone.
      </p>
      <button
        onclick={onConfirm}
        class="mt-6 h-12 w-full rounded-[14px] bg-[#B94A48] font-body text-white"
      >
        Yes, delete everything
      </button>
      <button
        onclick={onClose}
        class="mt-2 h-12 w-full rounded-[14px] border border-[#E8EEE9] bg-white font-body text-ink-slate"
      >
        Keep my data
      </button>
    </div>
  </div>
{/if}
