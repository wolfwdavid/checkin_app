<script lang="ts">
  import { slide } from 'svelte/transition';
  import { useLiveQuery } from '$lib/hooks/dexie.svelte';
  import { db } from '$lib/db/database';
  import {
    scheduleDaily,
    cancelNotification,
    requestNotificationPermission,
    getNotificationPermission,
  } from '$lib/utils/notifications';
  import Toggle from './Toggle.svelte';
  import SegmentedControl from './SegmentedControl.svelte';

  const TONE_OPTIONS = [
    { value: 'gentle', label: 'Gentle' },
    { value: 'practical', label: 'Practical' },
    { value: 'warm', label: 'Warm' },
    { value: 'minimal', label: 'Minimal' },
  ];

  const enabledPref = useLiveQuery(() => db.preferences.get('reminderEnabled'));
  const timePref = useLiveQuery(() => db.preferences.get('reminderTime'));
  const tonePref = useLiveQuery(() => db.preferences.get('reminderTone'));
  const openOnTapPref = useLiveQuery(() => db.preferences.get('openDailyOnTap'));

  let isEnabled = $derived((enabledPref.value?.value as boolean) ?? true);
  let reminderTime = $derived((timePref.value?.value as string) ?? '08:00');
  let reminderTone = $derived((tonePref.value?.value as string) ?? 'gentle');
  let openDailyOnTap = $derived((openOnTapPref.value?.value as boolean) ?? false);

  let permissionDenied = $derived(getNotificationPermission() === 'denied');

  async function handleToggle(checked: boolean) {
    await db.preferences.put({ key: 'reminderEnabled', value: checked });
    if (checked) {
      await requestNotificationPermission();
      scheduleDaily(reminderTime, reminderTone, openDailyOnTap);
    } else {
      cancelNotification();
    }
  }

  async function handleTimeChange(time: string) {
    await db.preferences.put({ key: 'reminderTime', value: time });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(time, reminderTone, openDailyOnTap);
    }
  }

  async function handleToneChange(tone: string) {
    await db.preferences.put({ key: 'reminderTone', value: tone });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(reminderTime, tone, openDailyOnTap);
    }
  }

  async function handleOpenOnTap(checked: boolean) {
    await db.preferences.put({ key: 'openDailyOnTap', value: checked });
    if (isEnabled && getNotificationPermission() === 'granted') {
      scheduleDaily(reminderTime, reminderTone, checked);
    }
  }
</script>

<Toggle
  label="Daily reminder"
  description="One gentle nudge each day"
  checked={isEnabled && !permissionDenied}
  onChange={handleToggle}
  disabled={permissionDenied}
/>

{#if permissionDenied}
  <p class="text-[13px] text-muted-slate pb-3 -mt-2">
    Notifications are blocked by your browser. You can enable them in your browser settings.
  </p>
{/if}

{#if isEnabled && !permissionDenied}
  <div transition:slide={{ duration: 200 }} class="overflow-hidden">
    <div class="flex items-center justify-between min-h-[48px] py-3">
      <span class="font-body text-base text-ink-slate">Reminder time</span>
      <input
        type="time"
        value={reminderTime}
        onchange={(e) => handleTimeChange(e.currentTarget.value)}
        class="h-11 font-body text-base border border-mist-sage rounded-[14px] px-3 focus:border-harbor-blue focus:outline-none"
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
  </div>
{/if}
