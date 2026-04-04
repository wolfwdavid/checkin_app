<script lang="ts">
  import { base } from '$app/paths';
  import SettingsSection from '$lib/components/settings/SettingsSection.svelte';
  import ReminderSettings from '$lib/components/settings/ReminderSettings.svelte';
  import LoggingPreferences from '$lib/components/settings/LoggingPreferences.svelte';
  import HomeScreenSettings from '$lib/components/settings/HomeScreenSettings.svelte';
  import PrivacySection from '$lib/components/settings/PrivacySection.svelte';
  import AboutSection from '$lib/components/settings/AboutSection.svelte';
  import DataManagement from '$lib/components/settings/DataManagement.svelte';
</script>

<div class="px-5 py-6 pb-24 space-y-8">
  <div class="flex items-center gap-2">
    <h1 class="font-heading text-2xl text-ink-slate">Settings</h1>
    <img src="{base}/check-in-logo.png" alt="C.H.E.C.K.-I.N. logo" class="w-[168px] h-[168px] object-contain shrink-0 ml-auto" />
  </div>

  <SettingsSection title="Reminders">
    <ReminderSettings />
  </SettingsSection>

  <SettingsSection title="Logging">
    <LoggingPreferences />
  </SettingsSection>

  <SettingsSection title="Home screen">
    <HomeScreenSettings />
  </SettingsSection>

  <SettingsSection title="Privacy">
    <PrivacySection />
  </SettingsSection>

  <SettingsSection title="Your data">
    <DataManagement />
  </SettingsSection>

  <SettingsSection title="About">
    <AboutSection />
  </SettingsSection>
</div>
