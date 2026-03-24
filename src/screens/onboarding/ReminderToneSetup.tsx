import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

const TONES = [
  { id: 'gentle', name: 'Gentle', description: 'Soft and encouraging' },
  { id: 'practical', name: 'Practical', description: 'Straightforward and clear' },
  { id: 'warm', name: 'Warm', description: 'Friendly and personal' },
  { id: 'minimal', name: 'Minimal', description: 'Brief and to the point' },
] as const;

export function ReminderToneSetup() {
  const store = useOnboardingStore();
  const navigate = useNavigate();
  const { reminderTone, setReminderTone } = store;

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
        What tone feels right?
      </h2>
      <p className="font-body text-muted-slate text-center mt-2 px-6">
        We will use this tone for reminders and encouragement
      </p>

      <div className="mt-6 flex flex-col">
        {TONES.map((tone) => {
          const isSelected = reminderTone === tone.id;
          return (
            <button
              key={tone.id}
              onClick={() => setReminderTone(tone.id)}
              className="bg-white rounded-card shadow-card p-4 mx-6 mb-3 w-auto text-left flex items-center gap-4"
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  isSelected ? 'border-harbor-blue' : 'border-mist-sage'
                }`}
              >
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-harbor-blue" />
                )}
              </div>
              <div>
                <p className="font-body font-semibold text-ink-slate">{tone.name}</p>
                <p className="font-body text-sm text-muted-slate">{tone.description}</p>
              </div>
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
