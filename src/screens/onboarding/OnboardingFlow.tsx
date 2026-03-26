import { AnimatePresence, motion } from 'motion/react';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { ProgressDots } from '../../components/onboarding/ProgressDots';
import { SplashScreen } from './SplashScreen';
import { ValuePropCards } from './ValuePropCards';
import { StepExplainer } from './StepExplainer';
import { VideoSuggestion } from './VideoSuggestion';
import { ReminderTimeSetup } from './ReminderTimeSetup';
import { ReminderToneSetup } from './ReminderToneSetup';
import { GoalSelection } from './GoalSelection';
import { PrivacySetup } from './PrivacySetup';
import { NotificationPermission } from './NotificationPermission';

const STEPS = [
  SplashScreen,
  ValuePropCards,
  StepExplainer,
  VideoSuggestion,
  ReminderTimeSetup,
  ReminderToneSetup,
  GoalSelection,
  PrivacySetup,
  NotificationPermission,
];

export function OnboardingFlow() {
  const currentStep = useOnboardingStore((s) => s.currentStep);
  const direction = useOnboardingStore((s) => s.direction);

  const StepComponent = STEPS[currentStep];

  return (
    <div className="min-h-screen bg-soft-paper flex flex-col">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentStep}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="flex-1 flex flex-col"
        >
          <StepComponent />
        </motion.div>
      </AnimatePresence>

      {currentStep > 0 && (
        <ProgressDots total={STEPS.length} current={currentStep} />
      )}
    </div>
  );
}
