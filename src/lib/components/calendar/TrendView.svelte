<script lang="ts">
  import { onMount } from 'svelte';
  import { format, subDays, parseISO } from 'date-fns';
  import Chart from 'chart.js/auto';
  import { useContentmentTrend, useCheckInFrequency } from '$lib/hooks/checkin-data.svelte';
  import SummaryStats from './SummaryStats.svelte';

  interface Props {
    rangeDays: number;
  }

  let { rangeDays }: Props = $props();

  const contentmentQuery = $derived(useContentmentTrend(rangeDays));
  const checkInQuery = $derived(useCheckInFrequency(rangeDays));

  let contentmentLogs = $derived(contentmentQuery.value);
  let checkIns = $derived(checkInQuery.value);

  function generateDateRange(days: number): string[] {
    return Array.from({ length: days }, (_, i) =>
      format(subDays(new Date(), days - 1 - i), 'yyyy-MM-dd'),
    );
  }

  let dateRange = $derived(generateDateRange(rangeDays));

  let contentmentData = $derived((() => {
    if (!contentmentLogs) return [];
    return dateRange.map((date) => {
      const log = contentmentLogs.find((l) => l.date === date);
      return {
        date: format(parseISO(date), 'd'),
        level: log?.level ?? null,
      };
    });
  })());

  let frequencyData = $derived((() => {
    if (!checkIns) return [];
    return dateRange.map((date) => {
      const count = checkIns.filter((c) => c.date === date).length;
      return {
        date: format(parseISO(date), 'd'),
        count,
      };
    });
  })());

  let checkInsThisWeek = $derived((() => {
    if (!checkIns) return 0;
    const weekAgo = format(subDays(new Date(), 6), 'yyyy-MM-dd');
    return checkIns.filter((c) => c.date >= weekAgo).length;
  })());

  let averageContentment = $derived((() => {
    if (!contentmentLogs || contentmentLogs.length === 0) return null;
    const sum = contentmentLogs.reduce((acc, l) => acc + l.level, 0);
    return sum / contentmentLogs.length;
  })());

  let hasData = $derived(
    (contentmentLogs && contentmentLogs.length > 0) || (checkIns && checkIns.length > 0),
  );

  let isLoading = $derived(contentmentLogs === undefined || checkIns === undefined);

  const prefersReducedMotion =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  let contentmentCanvas: HTMLCanvasElement;
  let frequencyCanvas: HTMLCanvasElement;
  let contentmentChart: Chart | null = null;
  let frequencyChart: Chart | null = null;

  $effect(() => {
    if (!contentmentCanvas || contentmentData.length === 0) return;

    if (contentmentChart) contentmentChart.destroy();

    contentmentChart = new Chart(contentmentCanvas, {
      type: 'line',
      data: {
        labels: contentmentData.map((d) => d.date),
        datasets: [
          {
            label: 'Contentment',
            data: contentmentData.map((d) => d.level),
            borderColor: '#3E6178',
            backgroundColor: 'rgba(62, 97, 120, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.3,
            pointRadius: 4,
            pointBackgroundColor: '#3E6178',
            pointHoverRadius: 6,
            pointHoverBackgroundColor: '#3E6178',
            pointHoverBorderColor: '#fff',
            pointHoverBorderWidth: 2,
            spanGaps: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: prefersReducedMotion ? false : { duration: 400, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#fff',
            titleColor: '#5E6A73',
            bodyColor: '#5E6A73',
            borderColor: '#E8EEE9',
            borderWidth: 1,
            cornerRadius: 8,
            titleFont: { size: 13 },
            bodyFont: { size: 13 },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 13 }, color: '#5E6A73' },
            border: { display: false },
          },
          y: {
            min: 1,
            max: 5,
            ticks: { stepSize: 1, font: { size: 13 }, color: '#5E6A73' },
            grid: { color: 'rgba(232, 238, 233, 0.4)', lineWidth: 1 },
            border: { display: false, dash: [3, 3] },
          },
        },
      },
    });

    return () => {
      if (contentmentChart) {
        contentmentChart.destroy();
        contentmentChart = null;
      }
    };
  });

  $effect(() => {
    if (!frequencyCanvas || frequencyData.length === 0) return;

    if (frequencyChart) frequencyChart.destroy();

    frequencyChart = new Chart(frequencyCanvas, {
      type: 'bar',
      data: {
        labels: frequencyData.map((d) => d.date),
        datasets: [
          {
            label: 'Activity',
            data: frequencyData.map((d) => d.count),
            backgroundColor: '#7B9485',
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: prefersReducedMotion ? false : { duration: 400, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#fff',
            titleColor: '#5E6A73',
            bodyColor: '#5E6A73',
            borderColor: '#E8EEE9',
            borderWidth: 1,
            cornerRadius: 8,
            titleFont: { size: 13 },
            bodyFont: { size: 13 },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 13 }, color: '#5E6A73' },
            border: { display: false },
          },
          y: {
            ticks: {
              precision: 0,
              font: { size: 13 },
              color: '#5E6A73',
            },
            grid: { color: 'rgba(232, 238, 233, 0.4)', lineWidth: 1 },
            border: { display: false, dash: [3, 3] },
          },
        },
      },
    });

    return () => {
      if (frequencyChart) {
        frequencyChart.destroy();
        frequencyChart = null;
      }
    };
  });
</script>

{#if isLoading}
  <!-- loading -->
{:else if !hasData}
  <div class="flex flex-col items-center justify-center py-16 px-6 text-center">
    <h2 class="font-display text-xl font-semibold text-ink-slate mb-2">
      Your story is just beginning
    </h2>
    <p class="font-body text-base text-muted-slate">
      After a few check-ins, you will see your contentment and activity here
    </p>
  </div>
{:else}
  <div class="flex flex-col gap-6">
    <!-- Contentment chart -->
    <div>
      <p class="font-body text-[13px] text-muted-slate uppercase tracking-wide mb-2">
        Contentment
      </p>
      <div class="h-[200px]">
        <canvas bind:this={contentmentCanvas}></canvas>
      </div>
    </div>

    <!-- Frequency bar chart -->
    <div>
      <p class="font-body text-[13px] text-muted-slate uppercase tracking-wide mb-2">
        Activity
      </p>
      <div class="h-[160px]">
        <canvas bind:this={frequencyCanvas}></canvas>
      </div>
    </div>

    <!-- Summary stats -->
    <SummaryStats {checkInsThisWeek} {averageContentment} />
  </div>
{/if}
