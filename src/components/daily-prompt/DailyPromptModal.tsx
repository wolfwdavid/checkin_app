import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { startOfWeek } from 'date-fns';
import { db } from '../../db/database';
import { useDailyPromptStore } from '../../stores/daily-prompt-store';
import { saveDailyPrompt } from '../../lib/checkin-persistence';
import { ProgressDots } from '../onboarding/ProgressDots';
import { ContentmentSlider } from './ContentmentSlider';

const lastProcessOptions = [
  'Today',
  'Yesterday',
  'Earlier this week',
  "I haven't recently",
];

export function DailyPromptModal() {
  const navigate = useNavigate();
  const {
    isOpen,
    currentStep,
    lastProcess,
    contentmentLevel,
    word,
    note,
    close,
    skip,
    nextStep,
    prevStep,
    setLastProcess,
    setContentmentLevel,
    setWord,
    setNote,
    reset,
  } = useDailyPromptStore();

  // Contentment frequency preference (STNG-05)
  const freqPref = useLiveQuery(() => db.preferences.get('contentmentFrequency'));
  const contentmentFrequency = (freqPref?.value as string) ?? 'every-checkin';

  const shouldSkipContentment = useLiveQuery(async () => {
    if (contentmentFrequency === 'every-checkin') return false;
    const today = new Date().toISOString().slice(0, 10);
    if (contentmentFrequency === 'daily') {
      const count = await db.contentmentLogs.where('date').equals(today).count();
      return count > 0;
    }
    if (contentmentFrequency === 'weekly') {
      const weekStart = startOfWeek(new Date());
      const count = await db.contentmentLogs
        .where('date')
        .aboveOrEqual(weekStart.toISOString().slice(0, 10))
        .count();
      return count > 0;
    }
    return false;
  }, [contentmentFrequency]);

  const contentmentSkippedByFreq = shouldSkipContentment === true;

  // Auto-advance past contentment step when frequency says skip
  useEffect(() => {
    if (currentStep === 1 && shouldSkipContentment === true) {
      nextStep();
    }
  }, [currentStep, shouldSkipContentment, nextStep]);

  const [saveError, setSaveError] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async (action: 'saved' | 'started-checkin') => {
    if (!lastProcess || (contentmentLevel === null && !contentmentSkippedByFreq)) return;
    setSaving(true);
    setSaveError(false);
    try {
      await saveDailyPrompt(
        lastProcess,
        contentmentLevel,
        word || undefined,
        note || undefined,
        action,
      );
      close();
      reset();
      if (action === 'started-checkin') {
        navigate('/checkin');
      }
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = () => {
    skip();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-soft-paper"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 250, damping: 28 }}
        >
          {/* Header */}
          <div className="flex items-center px-4 pt-4">
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={prevStep}
                className="p-1 text-harbor-blue"
                aria-label="Go back"
              >
                <ChevronLeft size={24} />
              </button>
            ) : (
              <div className="w-8" />
            )}
            <div className="flex-1">
              <ProgressDots total={5} current={currentStep} />
            </div>
            <div className="w-8" />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-center px-6 pb-8">
            {/* Step 1: Last process */}
            {currentStep === 0 && (
              <div className="flex flex-col items-center gap-6">
                <h2 className="font-display text-[20px] font-semibold text-ink-slate text-center">
                  When did you last check in with yourself?
                </h2>
                <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                  {lastProcessOptions.map((option) => {
                    const isSelected = lastProcess === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setLastProcess(option);
                          nextStep();
                        }}
                        className={`rounded-full py-3 px-4 font-body text-sm transition-colors ${
                          isSelected
                            ? 'bg-harbor-blue text-white border-2 border-harbor-blue'
                            : 'bg-transparent text-harbor-blue border-2 border-harbor-blue'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Contentment */}
            {currentStep === 1 && (
              <div className="flex flex-col items-center gap-6">
                <h2 className="font-display text-[20px] font-semibold text-ink-slate text-center">
                  How content are you feeling right now?
                </h2>
                <div className="w-full max-w-sm">
                  <ContentmentSlider
                    value={contentmentLevel}
                    onChange={setContentmentLevel}
                  />
                </div>
                <button
                  type="button"
                  disabled={contentmentLevel === null}
                  onClick={nextStep}
                  className="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}

            {/* Step 3: One word */}
            {currentStep === 2 && (
              <div className="flex flex-col items-center gap-6">
                <div className="text-center">
                  <h2 className="font-display text-[20px] font-semibold text-ink-slate">
                    One word for today
                  </h2>
                  <p className="mt-2 font-body text-base text-muted-slate">
                    Optional &mdash; whatever comes to mind
                  </p>
                </div>
                <input
                  type="text"
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  maxLength={30}
                  placeholder="Your word"
                  className="w-full max-w-sm text-center border-b-2 border-harbor-blue bg-transparent py-2 font-body text-base text-ink-slate placeholder:text-muted-slate/50 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="font-body text-[13px] text-muted-slate"
                >
                  Skip
                </button>
              </div>
            )}

            {/* Step 4: Note */}
            {currentStep === 3 && (
              <div className="flex flex-col items-center gap-6">
                <div className="text-center">
                  <h2 className="font-display text-[20px] font-semibold text-ink-slate">
                    Anything else?
                  </h2>
                  <p className="mt-2 font-body text-base text-muted-slate">
                    Optional &mdash; a thought, a feeling, a reminder
                  </p>
                </div>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={200}
                  rows={3}
                  placeholder="Your thoughts..."
                  className="w-full max-w-sm rounded-card border border-mist-sage bg-transparent p-3 font-body text-base text-ink-slate placeholder:text-muted-slate/50 focus:border-harbor-blue focus:outline-none resize-none"
                />
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full max-w-sm rounded-full bg-harbor-blue py-3 font-body text-base text-white"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="font-body text-[13px] text-muted-slate"
                >
                  Skip
                </button>
              </div>
            )}

            {/* Step 5: Actions */}
            {currentStep === 4 && (
              <div className="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
                {saveError && (
                  <div className="w-full rounded-card bg-red-50 p-3 text-center">
                    <p className="font-body text-sm text-red-700">
                      Couldn&apos;t save your entry. Please try again.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSave('saved')}
                      className="mt-2 font-body text-sm text-harbor-blue underline"
                    >
                      Try again
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('saved')}
                  className="w-full rounded-full bg-harbor-blue py-3 font-body text-base text-white disabled:opacity-60"
                >
                  Log my check-in
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('started-checkin')}
                  className="w-full rounded-full border-2 border-harbor-blue bg-white py-3 font-body text-base text-harbor-blue disabled:opacity-60"
                >
                  Log and start a check-in
                </button>
                <button
                  type="button"
                  onClick={handleSkip}
                  className="font-body text-[13px] text-muted-slate mt-2"
                >
                  Skip for today
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
