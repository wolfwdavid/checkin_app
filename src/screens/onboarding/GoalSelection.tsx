import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

const GOALS = [
  'Build a daily reset habit',
  'Manage stress better',
  'Find more calm in my day',
  'Improve focus and clarity',
  'Be kinder to myself',
];

export function GoalSelection() {
  const store = useOnboardingStore();
  const navigate = useNavigate();
  const { goals, toggleGoal } = store;

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
        What brings you here?
      </h2>
      <p className="font-body text-muted-slate text-center mt-2 px-6">
        Choose up to 2 goals (optional)
      </p>

      <div className="flex flex-wrap gap-3 justify-center px-6 mt-8">
        {GOALS.map((goal) => {
          const isSelected = goals.includes(goal);
          const isDisabled = !isSelected && goals.length >= 2;

          return (
            <button
              key={goal}
              onClick={() => toggleGoal(goal)}
              disabled={isDisabled}
              className={`px-4 py-2.5 rounded-chip font-body text-sm transition-colors ${
                isSelected
                  ? 'bg-harbor-blue text-white'
                  : isDisabled
                    ? 'bg-mist-sage/50 text-muted-slate/50 cursor-not-allowed'
                    : 'bg-mist-sage text-ink-slate'
              }`}
            >
              {goal}
            </button>
          );
        })}
      </div>

      <div className="flex-1" />

      <OnboardingNav
        onNext={() => store.next()}
        onBack={() => store.back()}
        onSkip={handleSkip}
        showBack={true}
      />
    </div>
  );
}
