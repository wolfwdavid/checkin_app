<script lang="ts">
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import audioSrc from '$lib/assets/checkin-5min-dry-run.m4a';

  let audioEl = $state<HTMLAudioElement | null>(null);
  let playing = $state(false);
  let ended = $state(false);
  let currentTime = $state(0);
  let duration = $state(0);

  function togglePlay() {
    if (!audioEl) return;
    if (playing) {
      audioEl.pause();
    } else {
      audioEl.play();
    }
  }

  function handleContinue() {
    if (audioEl) audioEl.pause();
    goto(`${base}/checkin/reflect/`);
  }

  function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }
</script>

<div class="px-5 py-6 flex flex-col items-center gap-6 min-h-[70vh] justify-center">
  <h2 class="font-display text-xl text-harbor-blue text-center">
    Listen &amp; Check In
  </h2>
  <p class="font-body text-sm text-muted-slate text-center max-w-xs">
    Press play and follow along with the guided check-in.
  </p>

  <audio
    bind:this={audioEl}
    src={audioSrc}
    onplay={() => playing = true}
    onpause={() => playing = false}
    onended={() => { playing = false; ended = true; }}
    ontimeupdate={() => { if (audioEl) currentTime = audioEl.currentTime; }}
    onloadedmetadata={() => { if (audioEl) duration = audioEl.duration; }}
  ></audio>

  <button
    onclick={togglePlay}
    class="w-20 h-20 rounded-full bg-harbor-blue text-white flex items-center justify-center shadow-lg hover:bg-harbor-blue/90 transition-colors"
  >
    {#if playing}
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <rect x="6" y="4" width="4" height="16" rx="1" />
        <rect x="14" y="4" width="4" height="16" rx="1" />
      </svg>
    {:else}
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="6,4 20,12 6,20" />
      </svg>
    {/if}
  </button>

  {#if duration > 0}
    <div class="w-full max-w-xs flex flex-col gap-1">
      <div class="w-full h-2 bg-mist-sage/30 rounded-full overflow-hidden">
        <div
          class="h-full bg-harbor-blue rounded-full transition-all duration-300"
          style="width: {(currentTime / duration) * 100}%"
        ></div>
      </div>
      <div class="flex justify-between text-xs text-muted-slate font-body">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  {/if}

  <button
    onclick={handleContinue}
    class="w-full py-4 rounded-card bg-harbor-blue text-white font-display text-lg {ended ? '' : 'opacity-60'}"
  >
    Continue
  </button>
</div>
