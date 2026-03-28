<script lang="ts">
  interface Props {
    value: number;
    onChange: (days: number) => void;
  }

  let { value, onChange }: Props = $props();

  const options = [7, 14, 30] as const;
</script>

<div class="flex justify-end">
  <div class="inline-flex rounded-full bg-mist-sage/30 p-[2px]">
    {#each options as days}
      <button
        type="button"
        onclick={() => onChange(days)}
        class="rounded-full px-3 font-body text-[13px] transition-colors {value === days
          ? 'bg-harbor-blue text-white'
          : 'text-muted-slate'}"
        style="height: 32px;"
      >
        {days} days
      </button>
    {/each}
  </div>
</div>
