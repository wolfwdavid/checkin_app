<script lang="ts">
  interface Props {
    checkInsThisWeek: number;
    averageContentment: number | null;
  }

  let { checkInsThisWeek, averageContentment }: Props = $props();
</script>

<div class="grid grid-cols-2 gap-4">
  <div class="rounded-card bg-white p-4 shadow-card">
    <p class="font-display text-[20px] font-semibold text-ink-slate">
      {checkInsThisWeek}
    </p>
    <p class="font-body text-[13px] text-muted-slate">
      check-ins this week
    </p>
  </div>
  <div class="rounded-card bg-white p-4 shadow-card">
    <p class="font-display text-[20px] font-semibold text-ink-slate">
      {averageContentment !== null ? averageContentment.toFixed(1) : '--'}
    </p>
    <p class="font-body text-[13px] text-muted-slate">
      average contentment
    </p>
  </div>
</div>
