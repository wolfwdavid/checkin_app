<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import { fade } from 'svelte/transition';
  import { db } from '$lib/db/database';
  import { scheduleDaily } from '$lib/utils/notifications';
  import { isNative } from '$lib/utils/platform';
  import { dailyPromptStore } from '$lib/stores/daily-prompt-store';
  import BottomNav from '$lib/components/navigation/BottomNav.svelte';
  import '../app.css';

  let { children } = $props();

  let loading = $state(true);
  let hasCompleted = $state(false);

  const isOnboarding = $derived(
    page.url.pathname.replace(base, '').startsWith('/onboarding'),
  );
  const isPromptOpen = $derived($dailyPromptStore.isOpen);

  onMount(async () => {
    if (navigator.storage?.persist) {
      await navigator.storage.persist();
    }

    // Native platform setup
    if (isNative()) {
      const { StatusBar, Style } = await import('@capacitor/status-bar');
      StatusBar.setBackgroundColor({ color: '#3E6178' }).catch(() => {});
      StatusBar.setStyle({ style: Style.Light }).catch(() => {});

      const { App: CapApp } = await import('@capacitor/app');
      CapApp.addListener('backButton', ({ canGoBack }) => {
        if (canGoBack) {
          window.history.back();
        } else {
          CapApp.exitApp();
        }
      });

      // Create notification channel for Android
      const { LocalNotifications } = await import('@capacitor/local-notifications');
      LocalNotifications.createChannel({
        id: 'daily-checkin',
        name: 'Daily Check-In Reminder',
        importance: 3,
        sound: 'default',
      }).catch(() => {});
    }

    const pref = await db.preferences.get('hasCompletedOnboarding');
    hasCompleted = pref?.value === true;
    loading = false;

    if (!hasCompleted && !isOnboarding) {
      goto(`${base}/onboarding/`, { replaceState: true });
    }

    const reminderTimePref = await db.preferences.get('reminderTime');
    if (reminderTimePref?.value && typeof reminderTimePref.value === 'string') {
      scheduleDaily(reminderTimePref.value);
    }
  });
</script>

{#if isOnboarding}
  {@render children()}
{:else if loading}
  <div class="min-h-screen bg-soft-paper"></div>
{:else}
  <div
    class="min-h-screen bg-soft-paper flex flex-col font-body text-ink-slate"
    style="padding-top: env(safe-area-inset-top)"
  >
    <main class="flex-1 overflow-y-auto">
      {#key page.url.pathname}
        <div class="min-h-full" in:fade={{ duration: 200 }}>
          {@render children()}
        </div>
      {/key}
    </main>
    {#if !isPromptOpen}
      <BottomNav />
    {/if}
  </div>
{/if}
