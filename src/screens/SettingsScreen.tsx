import { SettingsSection } from '../components/settings/SettingsSection';
import { ReminderSettings } from '../components/settings/ReminderSettings';
import { LoggingPreferences } from '../components/settings/LoggingPreferences';
import { HomeScreenSettings } from '../components/settings/HomeScreenSettings';
import { PrivacySection } from '../components/settings/PrivacySection';
import { AboutSection } from '../components/settings/AboutSection';

export function SettingsScreen() {
  return (
    <div className="px-5 py-6 pb-24 space-y-8">
      <h1 className="font-heading text-2xl text-ink-slate">Settings</h1>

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

      {/* DataManagement added in Plan 03 */}

      <SettingsSection title="About">
        <AboutSection />
      </SettingsSection>
    </div>
  );
}
