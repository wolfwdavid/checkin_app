<script lang="ts">
  interface Props {
    options: string[];
    selected: string[];
    onToggle: (option: string) => void;
    allowOther?: boolean;
    otherValue?: string;
    onOtherChange?: (value: string) => void;
    optional?: boolean;
  }

  let {
    options,
    selected,
    onToggle,
    allowOther = false,
    otherValue = '',
    onOtherChange,
    optional = false,
  }: Props = $props();

  let otherActive = $state(false);

  function handleOtherToggle() {
    otherActive = !otherActive;
    if (!otherActive && onOtherChange) {
      onOtherChange('');
    }
  }
</script>

<div class="flex flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    {#each options as option}
      {@const isSelected = selected.includes(option)}
      <button
        type="button"
        onclick={() => onToggle(option)}
        class="rounded-full px-4 py-2 text-sm font-body transition-colors {isSelected
          ? 'bg-harbor-blue text-white'
          : 'bg-white text-ink-slate border border-mist-sage'}"
      >
        {option}
      </button>
    {/each}
    {#if allowOther}
      <button
        type="button"
        onclick={handleOtherToggle}
        class="rounded-full px-4 py-2 text-sm font-body transition-colors {otherActive
          ? 'bg-harbor-blue text-white'
          : 'bg-white text-ink-slate border border-mist-sage'}"
      >
        Other
      </button>
    {/if}
  </div>
  {#if allowOther && otherActive}
    <input
      type="text"
      value={otherValue}
      oninput={(e) => onOtherChange?.(e.currentTarget.value)}
      placeholder="Type your own..."
      class="w-full rounded-lg border border-mist-sage px-4 py-2 text-sm font-body text-ink-slate placeholder:text-muted-slate focus:border-harbor-blue focus:outline-none"
    />
  {/if}
  {#if optional}
    <p class="text-xs text-muted-slate text-center">
      You can skip this step
    </p>
  {/if}
</div>
