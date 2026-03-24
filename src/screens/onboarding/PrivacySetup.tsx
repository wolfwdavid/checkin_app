import { motion } from 'motion/react';
import { Shield } from 'lucide-react';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

const PRIVACY_COMMITMENTS = [
  'Everything stays on your device',
  'No accounts or sign-ups',
  'No data sent anywhere',
  'No tracking or analytics',
];

export function PrivacySetup() {
  const store = useOnboardingStore();
  const navigate = useNavigate();
  const { researchDataOptIn, setResearchDataOptIn } = store;

  const handleFinish = async () => {
    await store.completeOnboarding();
    navigate('/');
  };

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
        Your privacy matters
      </h2>

      <div className="bg-white rounded-card shadow-card p-6 mx-6 mt-6">
        <div className="flex flex-col gap-3">
          {PRIVACY_COMMITMENTS.map((commitment) => (
            <div key={commitment} className="flex gap-2 items-start">
              <Shield size={16} className="text-sage-stone shrink-0 mt-0.5" />
              <p className="font-body text-sm text-ink-slate">{commitment}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 mt-6">
        <p className="font-body text-sm text-ink-slate pr-4">
          Share anonymous usage data to help improve the method
        </p>
        <button
          onClick={() => setResearchDataOptIn(!researchDataOptIn)}
          className={`relative w-12 h-7 rounded-full shrink-0 transition-colors ${
            researchDataOptIn ? 'bg-harbor-blue' : 'bg-mist-sage'
          }`}
          role="switch"
          aria-checked={researchDataOptIn}
        >
          <motion.div
            className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-card"
            animate={{ left: researchDataOptIn ? 26 : 4 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>
      </div>

      <p className="font-body text-xs text-muted-slate px-6 mt-2">
        This helps Simone understand how the method is used. No personal data is ever collected.
      </p>

      <div className="flex-1" />

      <OnboardingNav
        onNext={handleFinish}
        onBack={() => store.back()}
        onSkip={handleSkip}
        showBack={true}
        nextLabel="Finish"
      />
    </div>
  );
}
