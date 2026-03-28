<script lang="ts">
  import { X, Heart, Target } from 'lucide-svelte';
  import { format, parseISO } from 'date-fns';
  import { fly, fade } from 'svelte/transition';
  import { spring } from 'svelte/motion';
  import { useDayDetails } from '$lib/hooks/checkin-data.svelte';
  import {
    updateContentmentLog,
    deleteCheckIn,
    deleteContentmentLog,
  } from '$lib/utils/checkin-persistence';
  import { dragDismiss } from '$lib/actions/drag-dismiss';

  interface Props {
    isOpen: boolean;
    date: string;
    onClose: () => void;
  }

  let { isOpen, date, onClose }: Props = $props();

  const details = $derived(useDayDetails(date));
  let checkIns = $derived(details.checkIns.value);
  let contentment = $derived(details.contentment.value);

  let isEditing = $state(false);
  let showDeleteConfirm = $state(false);
  let editLevel = $state(0);
  let editFocus = $state(0);
  let editWord = $state('');
  let editNote = $state('');
  let editId = $state<number | null>(null);
  let saveError = $state<string | null>(null);
  let deleteError = $state<string | null>(null);
  let showUpdated = $state(false);
  let noteExpanded = $state(false);

  let displayDate = $derived((() => {
    try {
      return format(parseISO(date), 'EEEE, MMMM d');
    } catch {
      return date;
    }
  })());

  let hasData = $derived(
    (checkIns && checkIns.length > 0) || (contentment && contentment.length > 0),
  );

  function startEdit(log: {
    id?: number;
    level: number;
    focus?: number;
    word?: string;
    note?: string;
  }) {
    editId = log.id ?? null;
    editLevel = log.level;
    editFocus = log.focus ?? 0;
    editWord = log.word ?? '';
    editNote = log.note ?? '';
    isEditing = true;
    saveError = null;
  }

  async function handleUpdate() {
    if (editId === null) return;
    try {
      await updateContentmentLog(editId, {
        level: editLevel,
        focus: editFocus || undefined,
        word: editWord || undefined,
        note: editNote || undefined,
      });
      isEditing = false;
      saveError = null;
      showUpdated = true;
      setTimeout(() => (showUpdated = false), 2000);
    } catch {
      saveError = "Couldn't save your entry. Please try again.";
    }
  }

  async function handleDelete() {
    try {
      if (checkIns) {
        for (const ci of checkIns) {
          if (ci.id !== undefined) await deleteCheckIn(ci.id);
        }
      }
      if (contentment) {
        for (const cl of contentment) {
          if (cl.id !== undefined) await deleteContentmentLog(cl.id);
        }
      }
      showDeleteConfirm = false;
      deleteError = null;
      onClose();
    } catch {
      deleteError = "Couldn't delete this entry. Please try again.";
    }
  }
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 z-40 bg-ink-slate/30"
    role="presentation"
    transition:fade={{ duration: 200 }}
    onclick={onClose}
    onkeydown={(e) => e.key === 'Escape' && onClose()}
  ></div>

  <!-- Drawer -->
  <div
    class="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[20px] overflow-y-auto"
    style="max-height: 75vh; min-height: 40vh;"
    transition:fly={{ y: 400, duration: 300 }}
    use:dragDismiss={onClose}
  >
    <!-- Drag handle -->
    <div class="flex justify-center pt-3 pb-2">
      <div class="w-9 h-1 rounded-full bg-mist-sage"></div>
    </div>

    <!-- Header -->
    <div class="flex items-center justify-between px-4 pb-3">
      <h2 class="font-display text-xl font-semibold text-ink-slate">
        {displayDate}
      </h2>
      <button
        type="button"
        onclick={onClose}
        aria-label="Close drawer"
        class="p-1 text-muted-slate"
      >
        <X size={20} />
      </button>
    </div>

    <div class="h-px bg-mist-sage mx-4"></div>

    <!-- Content -->
    <div class="px-4 py-4 space-y-4">
      {#if !hasData}
        <p class="text-muted-slate font-body text-base">
          A quiet day. Nothing logged.
        </p>
      {/if}

      <!-- Check-in entries -->
      {#if checkIns}
        {#each checkIns as ci (ci.id ?? ci.completedAt)}
          <div class="flex items-center justify-between">
            <span
              class="px-3 py-1 rounded-full text-sm font-body {ci.type === 'guided'
                ? 'bg-harbor-blue text-white'
                : 'bg-mist-sage text-ink-slate'}"
            >
              {ci.type === 'guided' ? 'Guided check-in' : 'Quick log'}
            </span>
            <span class="font-body text-sm text-muted-slate">
              {format(new Date(ci.completedAt), 'h:mm a')}
            </span>
          </div>
        {/each}
      {/if}

      <!-- Contentment entries -->
      {#if !isEditing && contentment}
        {#each contentment as cl (cl.id ?? cl.recordedAt)}
          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <Heart size={16} class="text-sand-gold fill-sand-gold" />
              <span class="font-body text-base text-ink-slate">
                {cl.level} out of 5
              </span>
            </div>
            {#if cl.focus !== undefined && cl.focus !== null}
              <div class="flex items-center gap-2">
                <Target size={16} class="text-harbor-blue" />
                <span class="font-body text-base text-ink-slate">
                  {cl.focus} out of 5
                </span>
              </div>
            {/if}
            {#if cl.word}
              <p class="font-body text-base text-ink-slate">
                &ldquo;{cl.word}&rdquo;
              </p>
            {/if}
            {#if cl.note}
              <div>
                <p
                  class="font-body text-base text-ink-slate {!noteExpanded
                    ? 'line-clamp-2'
                    : ''}"
                >
                  {cl.note}
                </p>
                {#if cl.note.length > 80}
                  <button
                    type="button"
                    onclick={() => (noteExpanded = !noteExpanded)}
                    class="text-sm text-harbor-blue mt-1"
                  >
                    {noteExpanded ? 'Show less' : 'Show more'}
                  </button>
                {/if}
              </div>
            {/if}
          </div>
        {/each}
      {/if}

      <!-- Edit mode -->
      {#if isEditing}
        <div class="space-y-3">
          <div>
            <label class="font-body text-[13px] text-muted-slate uppercase tracking-wide">
              Contentment
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={editLevel}
              oninput={(e) => (editLevel = Number(e.currentTarget.value))}
              class="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
            />
          </div>
          <div>
            <label class="font-body text-[13px] text-muted-slate uppercase tracking-wide">
              Focus
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={editFocus}
              oninput={(e) => (editFocus = Number(e.currentTarget.value))}
              class="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
            />
          </div>
          <div>
            <label class="font-body text-[13px] text-muted-slate uppercase tracking-wide">
              Word
            </label>
            <input
              type="text"
              value={editWord}
              oninput={(e) => (editWord = e.currentTarget.value)}
              class="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
            />
          </div>
          <div>
            <label class="font-body text-[13px] text-muted-slate uppercase tracking-wide">
              Note
            </label>
            <textarea
              value={editNote}
              oninput={(e) => (editNote = e.currentTarget.value)}
              rows={3}
              class="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base resize-none"
            ></textarea>
          </div>
          {#if saveError}
            <div class="text-muted-slate font-body text-base">
              <p>{saveError}</p>
              <button type="button" onclick={handleUpdate} class="text-harbor-blue mt-1">
                Try again
              </button>
            </div>
          {/if}
          <div class="flex gap-3">
            <button
              type="button"
              onclick={handleUpdate}
              class="flex-1 py-2 bg-harbor-blue text-white rounded-lg font-body text-base"
            >
              Update entry
            </button>
            <button
              type="button"
              onclick={() => {
                isEditing = false;
                saveError = null;
              }}
              class="flex-1 py-2 border border-sage-stone text-sage-stone rounded-lg font-body text-base"
            >
              Discard changes
            </button>
          </div>
        </div>
      {/if}

      <!-- Updated toast -->
      {#if showUpdated}
        <p class="text-harbor-blue font-body text-base text-center">Updated</p>
      {/if}

      <!-- Actions -->
      {#if hasData && !isEditing}
        <div class="h-px bg-mist-sage"></div>
        <div class="flex items-center gap-4">
          {#if contentment && contentment.length > 0}
            <button
              type="button"
              onclick={() => startEdit(contentment[0])}
              class="py-2 px-4 border border-sage-stone text-sage-stone rounded-lg font-body text-base"
            >
              Edit
            </button>
          {/if}
          <button
            type="button"
            onclick={() => (showDeleteConfirm = true)}
            class="font-body text-base"
            style="color: #B94A48;"
          >
            Delete
          </button>
        </div>

        <!-- Delete confirmation -->
        {#if showDeleteConfirm}
          <div class="space-y-2 p-3 bg-soft-paper rounded-lg">
            <p class="font-body text-base text-ink-slate">
              Delete this entry? This cannot be undone.
            </p>
            {#if deleteError}
              <div class="text-muted-slate font-body text-base">
                <p>{deleteError}</p>
                <button type="button" onclick={handleDelete} class="text-harbor-blue mt-1">
                  Try again
                </button>
              </div>
            {/if}
            <div class="flex gap-3">
              <button
                type="button"
                onclick={handleDelete}
                class="font-body text-base font-medium"
                style="color: #B94A48;"
              >
                Yes, delete
              </button>
              <button
                type="button"
                onclick={() => {
                  showDeleteConfirm = false;
                  deleteError = null;
                }}
                class="font-body text-base text-muted-slate"
              >
                Keep entry
              </button>
            </div>
          </div>
        {/if}
      {/if}
    </div>
  </div>
{/if}
