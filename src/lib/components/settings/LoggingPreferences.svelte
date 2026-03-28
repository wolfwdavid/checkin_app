<script lang="ts">
  import { useLiveQuery } from '$lib/hooks/dexie.svelte';
  import { db } from '$lib/db/database';
  import SegmentedControl from './SegmentedControl.svelte';

  const CONTENTMENT_OPTIONS = [
    { value: 'every-checkin', label: 'Every check-in' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
  ];

  const TYPE_OPTIONS = [
    { value: 'guided', label: 'Guided' },
    { value: 'quick-log', label: 'Quick log' },
  ];

  const freqPref = useLiveQuery(() => db.preferences.get('contentmentFrequency'));
  const typePref = useLiveQuery(() => db.preferences.get('defaultCheckInType'));

  let contentmentFrequency = $derived((freqPref.value?.value as string) ?? 'every-checkin');
  let defaultCheckInType = $derived((typePref.value?.value as string) ?? 'guided');

  async function handleFrequencyChange(value: string) {
    await db.preferences.put({ key: 'contentmentFrequency', value });
  }

  async function handleTypeChange(value: string) {
    await db.preferences.put({ key: 'defaultCheckInType', value });
  }
</script>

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
