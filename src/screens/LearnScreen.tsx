import { TEACHING_VIDEO_ID, TEACHING_VIDEO_TITLE, TEACHING_VIDEO_DURATION } from '../content/video-config';
import { VideoCard } from '../components/video/VideoCard';
import { StepGuide } from '../components/learn/StepGuide';
import { PracticeCards } from '../components/learn/PracticeCards';
import { WhenToUseChips } from '../components/learn/WhenToUseChips';

export function LearnScreen() {
  return (
    <div className="px-5 py-6 pb-24 space-y-6">
      {/* Screen title */}
      <h1 className="font-heading text-2xl text-ink-slate">
        Learn the method
      </h1>

      {/* Simone's teaching video (LERN-01) */}
      <VideoCard
        variant="card"
        videoId={TEACHING_VIDEO_ID}
        title={TEACHING_VIDEO_TITLE}
        duration={TEACHING_VIDEO_DURATION}
      />

      {/* The 7 steps (LERN-02) */}
      <section>
        <h2 className="font-heading text-xl text-ink-slate">The 7 steps</h2>
        <StepGuide />
      </section>

      {/* Why regular practice helps (LERN-03) */}
      <section>
        <h2 className="font-heading text-xl text-ink-slate">
          Why regular practice helps
        </h2>
        <div className="mt-4">
          <PracticeCards />
        </div>
      </section>

      {/* When to use it (LERN-04) */}
      <section>
        <h2 className="font-heading text-xl text-ink-slate">When to use it</h2>
        <div className="mt-3">
          <WhenToUseChips />
        </div>
      </section>
    </div>
  );
}
