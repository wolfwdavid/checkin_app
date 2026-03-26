import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/database';
import { SegmentedControl } from './SegmentedControl';

const CONTENTMENT_OPTIONS = [
  { value: 'every-checkin', label: 'Every check-in' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
];

const TYPE_OPTIONS = [
  { value: 'guided', label: 'Guided' },
  { value: 'quick-log', label: 'Quick log' },
];

export function LoggingPreferences() {
  const freqPref = useLiveQuery(() => db.preferences.get('contentmentFrequency'));
  const typePref = useLiveQuery(() => db.preferences.get('defaultCheckInType'));

  const contentmentFrequency = (freqPref?.value as string) ?? 'every-checkin';
  const defaultCheckInType = (typePref?.value as string) ?? 'guided';

  const handleFrequencyChange = async (value: string) => {
    await db.preferences.put({ key: 'contentmentFrequency', value });
  };

  const handleTypeChange = async (value: string) => {
    await db.preferences.put({ key: 'defaultCheckInType', value });
  };

  return (
    <>
      <SegmentedControl
        label="Ask about contentment"
        options={CONTENTMENT_OPTIONS}
        selected={contentmentFrequency}
        onChange={handleFrequencyChange}
      />
      <SegmentedControl
        label="Default check-in type"
        options={TYPE_OPTIONS}
        selected={defaultCheckInType}
        onChange={handleTypeChange}
      />
    </>
  );
}
