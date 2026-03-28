<script lang="ts">
  import { useLiveQuery } from '$lib/hooks/dexie.svelte';
  import { db } from '$lib/db/database';
  import Toggle from './Toggle.svelte';

  const videoPref = useLiveQuery(() => db.preferences.get('showVideoOnHome'));
  const refresherPref = useLiveQuery(() => db.preferences.get('showRefresherOnHome'));

  let showVideo = $derived((videoPref.value?.value as boolean) ?? true);
  let showRefresher = $derived((refresherPref.value?.value as boolean) ?? true);

  async function handleVideoToggle(checked: boolean) {
    await db.preferences.put({ key: 'showVideoOnHome', value: checked });
  }

  async function handleRefresherToggle(checked: boolean) {
    await db.preferences.put({ key: 'showRefresherOnHome', value: checked });
  }
</script>

<Toggle label="Show video on Home" checked={showVideo} onChange={handleVideoToggle} />
<Toggle
  label="Show refresher card on Home"
  checked={showRefresher}
  onChange={handleRefresherToggle}
/>
