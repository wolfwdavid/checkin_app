<script lang="ts">
  interface Props {
    label: string;
    options: { value: string; label: string }[];
    selected: string;
    onChange: (value: string) => void;
  }

  let { label, options, selected, onChange }: Props = $props();
</script>

<div class="py-3">
  <span class="text-[13px] text-muted-slate mb-2 block">{label}</span>
  <div class="flex bg-soft-paper rounded-full h-9 p-1">
    {#each options as option (option.value)}
      <button
        type="button"
        onclick={() => onChange(option.value)}
        class="flex-1 rounded-full text-[13px] font-body transition-colors duration-200 {selected ===
        option.value
          ? 'bg-harbor-blue text-white'
          : 'bg-transparent text-muted-slate'}"
      >
        {option.label}
      </button>
    {/each}
  </div>
</div>
