import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { useCheckInStore } from '../../stores/checkin-store';
import { useSwipeNavigation } from '../../hooks/useSwipeNavigation';
import { useShakeDetection } from '../../hooks/useShakeDetection';
import { METHOD_STEPS } from '../../content/method-steps';
import { ProgressBar } from '../../components/checkin/ProgressBar';
import { GuidedStep } from './GuidedStep';

export function GuidedFlow() {
  const navigate = useNavigate();
  const currentStep = useCheckInStore((s) => s.currentStep);
  const direction = useCheckInStore((s) => s.direction);
  const responses = useCheckInStore((s) => s.responses);
  const next = useCheckInStore((s) => s.next);
  const back = useCheckInStore((s) => s.back);
  const setResponse = useCheckInStore((s) => s.setResponse);

  const [hintVisible, setHintVisible] = useState(true);

  const { onPanEnd, onTapAdvance } = useSwipeNavigation(
    () => {
      setHintVisible(false);
      next();
    },
    back,
  );

  useShakeDetection(() => {
    setHintVisible(false);
    next();
  });

  // Navigate to completion when past the last step
  if (currentStep >= METHOD_STEPS.length) {
    navigate('/checkin/complete', { replace: true });
    return null;
  }

  const step = METHOD_STEPS[currentStep];

  return (
    <div className="flex flex-col min-h-full">
      <ProgressBar total={7} current={currentStep} />
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentStep}
          custom={direction}
          initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          onPanEnd={onPanEnd}
          onPointerUp={onTapAdvance}
          style={{ touchAction: 'pan-y' }}
          className="flex-1"
        >
          <GuidedStep
            step={step}
            response={responses.get(step.id)}
            onResponseChange={(r) => setResponse(step.id, r)}
          />
        </motion.div>
      </AnimatePresence>

      {/* Tap hint for non-interactive steps */}
      {step.inputType === 'none' && hintVisible && (
        <p className="text-center text-xs text-muted-slate pb-4 animate-pulse">
          Tap anywhere to continue
        </p>
      )}
    </div>
  );
}
