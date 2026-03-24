import { BrowserRouter, Routes, Route } from 'react-router';
import { Layout } from './Layout';
import { HomePlaceholder } from '../screens/HomePlaceholder';
import { CheckInPlaceholder } from '../screens/CheckInPlaceholder';
import { CalendarPlaceholder } from '../screens/CalendarPlaceholder';
import { LearnPlaceholder } from '../screens/LearnPlaceholder';
import { SettingsPlaceholder } from '../screens/SettingsPlaceholder';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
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
