<script lang="ts">
  interface Props {
    value: number | null;
    onChange: (level: number) => void;
  }

  let { value, onChange }: Props = $props();

  const levels = [1, 2, 3, 4, 5];
</script>

<div class="flex flex-col gap-3 py-2">
  <div role="radiogroup" aria-label="Contentment level" class="flex items-center justify-between px-2">
    {#each levels as level}
      {@const isSelected = value === level}
      {@const isBeforeSelected = value !== null && level <= value}
      <div class="relative flex flex-col items-center" style="flex: 1">
        <!-- Track segment before this circle -->
        {#if level > 1}
          <div
            class="absolute top-1/2 right-1/2 h-[3px] w-full -translate-y-1/2"
            style="background-color: {isBeforeSelected ? '#3E6178' : '#E8EEE9'}"
          ></div>
        {/if}
        <button
          type="button"
          role="radio"
          aria-checked={isSelected}
          aria-label="Contentment level {level}"
          onclick={() => onChange(level)}
          class="relative z-10 rounded-full transition-all"
          style="width: {isSelected ? 24 : 20}px; height: {isSelected ? 24 : 20}px; background-color: {isSelected ? '#D9C9A3' : '#E8EEE9'}; border: 2px solid {isSelected ? '#3E6178' : 'transparent'}"
        ></button>
      </div>
    {/each}
  </div>
  <div class="flex justify-between px-2">
    <span class="font-body text-[13px] text-muted-slate">Not great</span>
    <span class="font-body text-[13px] text-muted-slate">Really well</span>
  </div>
</div>
