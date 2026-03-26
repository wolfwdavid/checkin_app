import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { BottomNav } from '../components/navigation/BottomNav';
import { db } from '../db/database';
import { scheduleDaily } from '../lib/notifications';
import { useDailyPromptStore } from '../stores/daily-prompt-store';

export function Layout() {
  const location = useLocation();
  const isPromptOpen = useDailyPromptStore((s) => s.isOpen);
  const reminderTimePref = useLiveQuery(() => db.preferences.get('reminderTime'));

  useEffect(() => {
    if (reminderTimePref?.value && typeof reminderTimePref.value === 'string') {
      scheduleDaily(reminderTimePref.value);
    }
  }, [reminderTimePref]);

  return (
    <div
      className="min-h-screen bg-soft-paper flex flex-col font-body text-ink-slate"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      {!isPromptOpen && <BottomNav />}
    </div>
  );
}
