import { useLiveQuery } from 'dexie-react-hooks';
import { AnimatePresence, motion } from 'motion/react';
import { db } from '../../db/database';
import {
  scheduleDaily,
  cancelNotification,
  requestNotificationPermission,
  getNotificationPermission,
} from '../../lib/notifications';
import { Toggle } from './Toggle';
import { SegmentedControl } from './SegmentedControl';

const TONE_OPTIONS = [
  { value: 'gentle', label: 'Gentle' },
  { value: 'practical', label: 'Practical' },
  { value: 'warm', label: 'Warm' },
  { value: 'minimal', label: 'Minimal' },
];

export function ReminderSettings() {
  const enabledPref = useLiveQuery(() => db.preferences.get('reminderEnabled'));
  const timePref = useLiveQuery(() => db.preferences.get('reminderTime'));
  const tonePref = useLiveQuery(() => db.preferences.get('reminderTone'));
  const openOnTapPref = useLiveQuery(() => db.preferences.get('openDailyOnTap'));

  const isEnabled = (enabledPref?.value as boolean) ?? true;
  const reminderTime = (timePref?.value as string) ?? '08:00';
  const reminderTone = (tonePref?.value as string) ?? 'gentle';
  const openDailyOnTap = (openOnTapPref?.value as boolean) ?? false;

  const permissionDenied = getNotificationPermission() === 'denied';

  const handleToggle = async (checked: boolean) => {
    await db.preferences.put({ key: 'reminderEnabled', value: checked });
    if (checked) {
      await requestNotificationPermission();
      scheduleDaily(reminderTime, reminderTone, openDailyOnTap);
    } else {
      cancelNotification();
    }
  };

  const handleTimeChange = async (time: string) => {
    await db.preferences.put({ key: 'reminderTime', value: time });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(time, reminderTone, openDailyOnTap);
    }
  };

  const handleToneChange = async (tone: string) => {
    await db.preferences.put({ key: 'reminderTone', value: tone });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(reminderTime, tone, openDailyOnTap);
    }
  };

  const handleOpenOnTap = async (checked: boolean) => {
    await db.preferences.put({ key: 'openDailyOnTap', value: checked });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(reminderTime, reminderTone, checked);
    }
  };

  return (
    <>
      <Toggle
        label="Daily reminder"
        description="One gentle nudge each day"
        checked={isEnabled && !permissionDenied}
        onChange={handleToggle}
        disabled={permissionDenied}
      />
      {permissionDenied && (
        <p className="text-[13px] text-muted-slate pb-3 -mt-2">
          Notifications are blocked by your browser. You can enable them in your browser settings.
        </p>
      )}
      <AnimatePresence>
        {isEnabled && !permissionDenied && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between min-h-[48px] py-3">
              <span className="font-body text-base text-ink-slate">Reminder time</span>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="h-11 font-body text-base border border-mist-sage rounded-[14px] px-3 focus:border-harbor-blue focus:outline-none"
              />
            </div>
            <SegmentedControl
              label="Tone"
              options={TONE_OPTIONS}
              selected={reminderTone}
              onChange={handleToneChange}
            />
            <Toggle
              label="Open check-in on reminder tap"
              description="Go straight to the daily check-in when you tap the notification"
              checked={openDailyOnTap}
              onChange={handleOpenOnTap}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
