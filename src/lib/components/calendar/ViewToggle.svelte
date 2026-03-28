<script lang="ts">
  interface Props {
    value: 'calendar' | 'trends';
    onChange: (value: 'calendar' | 'trends') => void;
  }

  let { value, onChange }: Props = $props();
</script>

<div class="flex rounded-full bg-mist-sage/30 p-[2px]">
  <button
    type="button"
    onclick={() => onChange('calendar')}
    class="flex-1 rounded-full py-2 text-center font-body text-base transition-colors {value ===
    'calendar'
      ? 'bg-harbor-blue text-white'
      : 'bg-soft-paper text-muted-slate'}"
    style="height: 36px;"
  >
    Calendar
  </button>
  <button
    type="button"
    onclick={() => onChange('trends')}
    class="flex-1 rounded-full py-2 text-center font-body text-base transition-colors {value ===
    'trends'
      ? 'bg-harbor-blue text-white'
      : 'bg-soft-paper text-muted-slate'}"
    style="height: 36px;"
  >
    Trends
  </button>
</div>
