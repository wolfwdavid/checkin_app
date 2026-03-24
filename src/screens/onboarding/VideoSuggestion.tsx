import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { VideoCard } from '../../components/video/VideoCard';
import { TEACHING_VIDEO_ID, TEACHING_VIDEO_TITLE, TEACHING_VIDEO_DURATION } from '../../content/video-config';
import { useNavigate } from 'react-router';

export function VideoSuggestion() {
  const store = useOnboardingStore();
  const navigate = useNavigate();

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center">
        <h2 className="font-display text-2xl text-harbor-blue text-center">
          Want to see it in action?
        </h2>
        <p className="font-body text-muted-slate text-center mt-3 px-6">
          Watch Simone walk you through the process. It takes about 9 minutes.
        </p>
        <div className="mx-6 mt-6 w-full max-w-sm px-6">
          <VideoCard
            variant="card"
            videoId={TEACHING_VIDEO_ID}
            title={TEACHING_VIDEO_TITLE}
            duration={TEACHING_VIDEO_DURATION}
          />
        </div>
      </div>

      <OnboardingNav
        onNext={() => store.next()}
        onBack={() => store.back()}
        onSkip={handleSkip}
        showBack={true}
        nextLabel="Continue"
      />
    </div>
  );
}
