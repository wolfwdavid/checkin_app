import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/database';
import { Toggle } from './Toggle';

export function HomeScreenSettings() {
  const videoPref = useLiveQuery(() => db.preferences.get('showVideoOnHome'));
  const refresherPref = useLiveQuery(() => db.preferences.get('showRefresherOnHome'));

  const showVideo = (videoPref?.value as boolean) ?? true;
  const showRefresher = (refresherPref?.value as boolean) ?? true;

  const handleVideoToggle = async (checked: boolean) => {
    await db.preferences.put({ key: 'showVideoOnHome', value: checked });
  };

  const handleRefresherToggle = async (checked: boolean) => {
    await db.preferences.put({ key: 'showRefresherOnHome', value: checked });
  };

  return (
    <>
      <Toggle
        label="Show video on Home"
        checked={showVideo}
        onChange={handleVideoToggle}
      />
      <Toggle
        label="Show refresher card on Home"
        checked={showRefresher}
        onChange={handleRefresherToggle}
      />
    </>
  );
}
