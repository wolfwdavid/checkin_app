import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Layout } from './Layout';
import { HomeScreen } from '../screens/HomeScreen';
import { CheckInScreen } from '../screens/checkin/CheckInScreen';
import { StepOverview } from '../screens/checkin/StepOverview';
import { GuidedFlow } from '../screens/checkin/GuidedFlow';
import { CompletionScreen } from '../screens/checkin/CompletionScreen';
import { ContentmentTapScreen } from '../screens/checkin/ContentmentTapScreen';
import { ContentmentConfirm } from '../screens/checkin/ContentmentConfirm';
import { CalendarPlaceholder } from '../screens/CalendarPlaceholder';
import { LearnPlaceholder } from '../screens/LearnPlaceholder';
import { SettingsPlaceholder } from '../screens/SettingsPlaceholder';
import { useHasCompletedOnboarding } from '../hooks/useOnboardingGate';
import { OnboardingFlow } from '../screens/onboarding/OnboardingFlow';

function OnboardingGate({ children }: { children: React.ReactNode }) {
  const { isLoading, hasCompleted } = useHasCompletedOnboarding();
  if (isLoading) return null;
  if (!hasCompleted) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/onboarding" element={<OnboardingFlow />} />
        <Route
          element={
            <OnboardingGate>
              <Layout />
            </OnboardingGate>
          }
        >
          <Route index element={<HomeScreen />} />
          <Route path="checkin" element={<CheckInScreen />}>
            <Route index element={<StepOverview />} />
            <Route path="guided" element={<GuidedFlow />} />
            <Route path="complete" element={<CompletionScreen />} />
            <Route path="reflect" element={<ContentmentTapScreen />} />
            <Route path="confirm" element={<ContentmentConfirm />} />
          </Route>
          <Route path="calendar" element={<CalendarPlaceholder />} />
          <Route path="learn" element={<LearnPlaceholder />} />
          <Route path="settings" element={<SettingsPlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
