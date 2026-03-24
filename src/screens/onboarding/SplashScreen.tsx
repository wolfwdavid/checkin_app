import { useOnboardingStore } from '../../stores/onboarding-store';
import { VideoCard } from '../../components/video/VideoCard';
import { TEACHING_VIDEO_ID } from '../../content/video-config';

export function SplashScreen() {
  const next = useOnboardingStore((s) => s.next);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      <h1 className="font-display text-4xl font-semibold text-harbor-blue text-center">
        C.H.E.C.K.-I.N.
      </h1>
      <p className="font-body text-lg text-muted-slate text-center mt-3">
        A daily reset you can do anywhere
      </p>
      <button
        onClick={next}
        className="w-full bg-harbor-blue text-white font-body font-medium py-4 rounded-button text-lg mt-10"
      >
        Get Started
      </button>
      <div className="mt-4">
        <VideoCard variant="button" videoId={TEACHING_VIDEO_ID} />
      </div>
    </div>
  );
}
