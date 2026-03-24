import { METHOD_STEPS } from '../../content/method-steps';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

export function StepExplainer() {
  const store = useOnboardingStore();
  const navigate = useNavigate();

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
        The 7 steps of C.H.E.C.K.-I.N.
      </h2>
      <p className="font-body text-muted-slate text-center mt-2 px-6">
        A simple process you will learn to do from memory
      </p>

      <div className="flex-1 overflow-y-auto mt-4 pb-2">
        {METHOD_STEPS.map((step) => (
          <div key={step.id} className="flex gap-4 px-6 py-3 items-start">
            <div className="w-10 h-10 rounded-full bg-harbor-blue text-white flex items-center justify-center font-display text-lg font-bold shrink-0">
              {step.letter}
            </div>
            <div>
              <p className="font-body font-semibold text-ink-slate">{step.name}</p>
              <p className="font-body text-sm text-muted-slate mt-0.5">{step.headline}</p>
            </div>
          </div>
        ))}
      </div>

      <OnboardingNav
        onNext={() => store.next()}
        onBack={() => store.back()}
        onSkip={handleSkip}
        showBack={true}
      />
    </div>
  );
}
