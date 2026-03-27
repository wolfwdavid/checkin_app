import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { BookOpen } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTodayContentment, useLastCheckIn, useWeekActivity, useTodayPromptStatus } from '../hooks/useCheckInData';
import { saveQuickLog } from '../lib/checkin-persistence';
import { fireBalloons } from '../lib/celebration';
import { getRandomQuote, type WisdomQuote } from '../content/wisdom-quotes';
import { TEACHING_VIDEO_ID, TEACHING_VIDEO_TITLE, TEACHING_VIDEO_DURATION } from '../content/video-config';
import { VideoCard } from '../components/video/VideoCard';
import { ContentmentCard } from '../components/checkin/ContentmentCard';
import { LastProcessCard } from '../components/checkin/LastProcessCard';
import { ActivityStrip } from '../components/checkin/ActivityStrip';
import { DailyPromptModal } from '../components/daily-prompt/DailyPromptModal';
import { SkippedBanner } from '../components/daily-prompt/SkippedBanner';
import { useDailyPromptStore } from '../stores/daily-prompt-store';
import { db } from '../db/database';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function HomeScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const todayContentment = useTodayContentment();
  const lastCheckIn = useLastCheckIn();
  const weekActivity = useWeekActivity();
  const promptStatus = useTodayPromptStatus();
  const { isOpen, open, skippedToday } = useDailyPromptStore();

  const showVideoPref = useLiveQuery(() => db.preferences.get('showVideoOnHome'));
  const showRefresherPref = useLiveQuery(() => db.preferences.get('showRefresherOnHome'));
  const showVideo = (showVideoPref?.value as boolean) ?? true;
  const showRefresher = (showRefresherPref?.value as boolean) ?? true;

  const checkInTypePref = useLiveQuery(() => db.preferences.get('defaultCheckInType'));
  const defaultCheckInType = (checkInTypePref?.value as string) ?? 'guided';
  const primaryIsGuided = defaultCheckInType === 'guided';

  const [showCelebration, setShowCelebration] = useState(false);
  const [quote, setQuote] = useState<WisdomQuote | null>(null);
  const [countdown, setCountdown] = useState(0);

  // Auto-open daily prompt on mount if unanswered today (D-09)
  useEffect(() => {
    if (promptStatus === undefined) return; // still loading
    if (promptStatus === null && !skippedToday && !isOpen) {
      open();
    }
  }, [promptStatus, skippedToday, isOpen, open]);

  // Open prompt from notification tap URL param (D-22)
  useEffect(() => {
    if (searchParams.get('prompt') === 'true') {
      open();
    }
  }, [searchParams, open]);

  const handleQuickLog = useCallback(async () => {
    await saveQuickLog();
    const selectedQuote = getRandomQuote();
    setQuote(selectedQuote);
    setShowCelebration(true);
    setCountdown(9);
    fireBalloons();
  }, []);

  const dismissCelebration = useCallback(() => {
    setShowCelebration(false);
    setQuote(null);
  }, []);

  useEffect(() => {
    if (!showCelebration) return;
    const tick = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    const timer = setTimeout(dismissCelebration, 9000);
    return () => { clearTimeout(timer); clearInterval(tick); };
  }, [showCelebration, dismissCelebration]);

  return (
    <div className="px-5 py-6 pb-24 space-y-4">
      {/* Skipped banner (D-12) */}
      <SkippedBanner />

      {/* Greeting (HOME-01) */}
      <div>
        <h1 className="font-heading text-2xl text-ink-slate">
          {getGreeting()}
        </h1>
        <p className="mt-1 font-body text-sm text-muted-slate">
          Ready for your daily reset?
        </p>
      </div>

      {/* Start Check-In CTA (HOME-01, CHKN-01) */}
      <button
        onClick={() => navigate('/checkin')}
        className={primaryIsGuided
          ? 'w-full rounded-card bg-harbor-blue py-4 font-heading text-lg text-white shadow-card'
          : 'w-full rounded-card border-2 border-harbor-blue py-3 font-heading text-base text-harbor-blue'}
      >
        Start Check-In
      </button>

      {/* Quick Log CTA (HOME-02, CHKN-10, D-17) */}
      <button
        onClick={handleQuickLog}
        className={primaryIsGuided
          ? 'w-full rounded-card border-2 border-harbor-blue py-3 font-heading text-base text-harbor-blue'
          : 'w-full rounded-card bg-harbor-blue py-4 font-heading text-lg text-white shadow-card'}
      >
        I did it!
      </button>

      {/* Contentment Card (HOME-03) */}
      <ContentmentCard contentment={todayContentment} />

      {/* Last Process Card (HOME-04) */}
      <LastProcessCard lastCheckIn={lastCheckIn} />

      {/* Activity Strip (HOME-05) */}
      <ActivityStrip checkIns={weekActivity} />

      {/* Refresher Card (HOME-06) */}
      {showRefresher && (
        <button
          onClick={() => navigate('/learn')}
          className="flex w-full items-center gap-3 rounded-card bg-white p-4 text-left shadow-card"
        >
          <BookOpen size={20} className="shrink-0 text-harbor-blue" />
          <div>
            <p className="font-heading text-sm text-harbor-blue">
              Need a refresher?
            </p>
            <p className="mt-0.5 text-xs text-muted-slate">
              Review the 7-step method
            </p>
          </div>
        </button>
      )}

      {/* Video Link (HOME-07, D-03) */}
      {showVideo && (
        <VideoCard
          variant="card"
          videoId={TEACHING_VIDEO_ID}
          title={TEACHING_VIDEO_TITLE}
          duration={TEACHING_VIDEO_DURATION}
        />
      )}

      {/* Quick-log celebration overlay (D-18) */}
      {showCelebration && quote && (
        <div
          role="dialog"
          aria-label="Celebration"
          onClick={dismissCelebration}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-slate/40 px-8"
        >
          <div className="rounded-card bg-white p-8 text-center shadow-card">
            <p className="font-heading text-xl text-harbor-blue">
              {quote.text}
            </p>
            <p className="mt-3 text-xs text-muted-slate italic">
              &mdash; {quote.source}
            </p>
            <p className="mt-4 text-xs text-muted-slate">{countdown}s</p>
          </div>
        </div>
      )}

      {/* Daily prompt modal overlay (D-09) */}
      <DailyPromptModal />
    </div>
  );
}
