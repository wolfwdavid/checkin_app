<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { exportAsJSON, exportAsCSV } from '$lib/utils/data-export';
  import DeleteConfirmModal from './DeleteConfirmModal.svelte';
  import { db } from '$lib/db/database';

  let showDeleteConfirm = $state(false);
  let exportError = $state<string | null>(null);

  async function handleExportJSON() {
    try {
      exportError = null;
      await exportAsJSON();
    } catch {
      exportError = 'json';
    }
  }

  async function handleExportCSV() {
    try {
      exportError = null;
      await exportAsCSV();
    } catch {
      exportError = 'csv';
    }
  }

  async function handleDeleteAll() {
    await db.delete();
    await db.open();
    goto(`${base}/onboarding/`, { replaceState: true });
  }
</script>

<div class="space-y-2">
  <button
    onclick={handleExportJSON}
    aria-label="Export all data as JSON file"
    class="h-12 w-full rounded-[14px] bg-harbor-blue font-body text-white"
  >
    Export as JSON
  </button>

  <button
    onclick={handleExportCSV}
    aria-label="Export all data as CSV file"
    class="h-12 w-full rounded-[14px] border border-[#7B9485] bg-white font-body text-[#7B9485]"
  >
    Export as CSV
  </button>

  <button
    onclick={() => (showDeleteConfirm = true)}
    class="mt-2 h-12 w-full rounded-[14px] border border-[#B94A48] bg-white font-body text-[#B94A48]"
  >
    Delete all my data
  </button>

  {#if exportError}
    <div class="mt-2 text-sm text-[#B94A48]">
      <p>Couldn't export your data. Please try again.</p>
      <button
        onclick={exportError === 'json' ? handleExportJSON : handleExportCSV}
        class="mt-1 text-harbor-blue underline"
      >
        Try again
      </button>
    </div>
  {/if}

  <DeleteConfirmModal
    isOpen={showDeleteConfirm}
    onClose={() => (showDeleteConfirm = false)}
    onConfirm={handleDeleteAll}
  />
</div>
