<script lang="ts">
  interface Props {
    label: string;
    description?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
  }

  let { label, description, checked, onChange, disabled = false }: Props = $props();
</script>

<div
  class="flex items-center justify-between min-h-[48px] py-3 {disabled ? 'opacity-50' : ''}"
>
  <div class="flex-1 pr-3">
    <span class="font-body text-base text-ink-slate">{label}</span>
    {#if description}
      <p class="text-[13px] text-muted-slate mt-0.5">{description}</p>
    {/if}
  </div>
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    {disabled}
    onclick={() => !disabled && onChange(!checked)}
    class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out {checked
      ? 'bg-harbor-blue'
      : 'bg-muted-slate/30'} {disabled ? 'cursor-not-allowed' : ''}"
  >
    <span
      class="pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out {checked
        ? 'translate-x-5'
        : 'translate-x-0.5'} relative"
      style="top: 2px;"
    ></span>
  </button>
</div>
