import { useState } from 'react';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

const PRESETS = [
  { label: 'Morning', value: '08:00' },
  { label: 'Midday', value: '12:00' },
  { label: 'Evening', value: '18:00' },
] as const;

const PRESET_VALUES = new Set(PRESETS.map((p) => p.value));

export function ReminderTimeSetup() {
  const store = useOnboardingStore();
  const navigate = useNavigate();
  const { reminderTime, setReminderTime } = store;

  // Track whether the user explicitly selected "Custom"
  const [isCustomMode, setIsCustomMode] = useState(
    () => !PRESET_VALUES.has(reminderTime as '08:00' | '12:00' | '18:00')
  );

  const handlePresetClick = (value: string) => {
    setIsCustomMode(false);
    setReminderTime(value);
  };

  const handleCustomClick = () => {
    setIsCustomMode(true);
    // If current value is a preset, initialize custom input to '08:00'
    if (PRESET_VALUES.has(reminderTime as '08:00' | '12:00' | '18:00')) {
      setReminderTime('08:00');
    }
  };

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="font-display text-2xl text-harbor-blue text-center px-6 pt-6">
        When should we remind you?
      </h2>
      <p className="font-body text-muted-slate text-center mt-2 px-6">
        Choose a time that works for your daily reset
      </p>

      <div className="grid grid-cols-4 bg-mist-sage rounded-button p-1 mx-6 mt-8">
        {PRESETS.map((preset) => {
          const isActive = !isCustomMode && reminderTime === preset.value;
          return (
            <button
              key={preset.value}
              onClick={() => handlePresetClick(preset.value)}
              className={`py-3 text-sm font-body font-medium rounded-button transition-colors ${
                isActive
                  ? 'bg-white text-harbor-blue shadow-card'
                  : 'text-muted-slate'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
        <button
          onClick={handleCustomClick}
          className={`py-3 text-sm font-body font-medium rounded-button transition-colors ${
            isCustomMode
              ? 'bg-white text-harbor-blue shadow-card'
              : 'text-muted-slate'
          }`}
        >
          Custom
        </button>
      </div>

      {isCustomMode && (
        <div className="mx-6 mt-4">
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            className="w-full px-4 py-3 rounded-button border border-mist-sage font-body text-ink-slate"
          />
        </div>
      )}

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
