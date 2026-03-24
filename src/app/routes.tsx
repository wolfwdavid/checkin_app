import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Layout } from './Layout';
import { HomePlaceholder } from '../screens/HomePlaceholder';
import { CheckInPlaceholder } from '../screens/CheckInPlaceholder';
import { CalendarPlaceholder } from '../screens/CalendarPlaceholder';
import { LearnPlaceholder } from '../screens/LearnPlaceholder';
import { SettingsPlaceholder } from '../screens/SettingsPlaceholder';
import { useHasCompletedOnboarding } from '../hooks/useOnboardingGate';

function OnboardingGate({ children }: { children: React.ReactNode }) {
  const { isLoading, hasCompleted } = useHasCompletedOnboarding();
  if (isLoading) return null;
  if (!hasCompleted) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

function OnboardingPlaceholder() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-soft-paper font-body text-ink-slate">
      Onboarding Flow (Plan 02)
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/onboarding" element={<OnboardingPlaceholder />} />
        <Route
          element={
            <OnboardingGate>
              <Layout />
            </OnboardingGate>
          }
        >
          <Route index element={<HomePlaceholder />} />
          <Route path="checkin" element={<CheckInPlaceholder />} />
          <Route path="calendar" element={<CalendarPlaceholder />} />
          <Route path="learn" element={<LearnPlaceholder />} />
          <Route path="settings" element={<SettingsPlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
