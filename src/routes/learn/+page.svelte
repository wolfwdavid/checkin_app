<script lang="ts">
  import { base } from '$app/paths';
  import {
    TEACHING_VIDEO_ID,
    TEACHING_VIDEO_TITLE,
    TEACHING_VIDEO_DURATION
  } from '$lib/content/video-config';
  import VideoCard from '$lib/components/video/VideoCard.svelte';
  import StepGuide from '$lib/components/learn/StepGuide.svelte';
  import PracticeCards from '$lib/components/learn/PracticeCards.svelte';
  import WhenToUseChips from '$lib/components/learn/WhenToUseChips.svelte';
</script>

<div class="px-5 py-6 pb-24 space-y-6">
  <!-- Screen title -->
  <div class="flex items-center gap-2">
    <h1 class="font-heading text-2xl text-ink-slate">
      Learn the method
    </h1>
    <img src="{base}/check-in-logo.png" alt="C.H.E.C.K.-I.N. logo" class="w-[168px] h-[168px] object-contain shrink-0 ml-auto" />
  </div>

  <!-- Simone's teaching video (LERN-01) -->
  <VideoCard
    variant="card"
    videoId={TEACHING_VIDEO_ID}
    title={TEACHING_VIDEO_TITLE}
    duration={TEACHING_VIDEO_DURATION}
  />

  <!-- The 7 steps (LERN-02) -->
  <section>
    <h2 class="font-display text-2xl text-harbor-blue">The 7 Steps</h2>
    <StepGuide />
  </section>

  <!-- Why regular practice helps (LERN-03) -->
  <section>
    <h2 class="font-heading text-xl text-ink-slate">
      Why regular practice helps
    </h2>
    <div class="mt-4">
      <PracticeCards />
    </div>
  </section>

  <!-- When to use it (LERN-04) -->
  <section>
    <h2 class="font-heading text-xl text-ink-slate">When to use it</h2>
    <div class="mt-3">
      <WhenToUseChips />
    </div>
  </section>
</div>
