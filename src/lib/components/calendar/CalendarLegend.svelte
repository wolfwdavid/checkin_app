<script lang="ts">
  import { Heart } from 'lucide-svelte';
</script>

<div class="flex items-center gap-4 mt-4">
  <!-- Guided check-in -->
  <div class="flex items-center gap-2">
    <span class="inline-block w-1.5 h-1.5 rounded-full bg-harbor-blue"></span>
    <span class="font-body text-[13px] text-muted-slate">Check-in</span>
  </div>

  <!-- Quick log -->
  <div class="flex items-center gap-2">
    <span class="inline-block w-1.5 h-1.5 rounded-full border-[1.5px] border-harbor-blue"></span>
    <span class="font-body text-[13px] text-muted-slate">Quick log</span>
  </div>

  <!-- Contentment -->
  <div class="flex items-center gap-2">
    <Heart size={8} class="text-sand-gold fill-sand-gold" />
    <span class="font-body text-[13px] text-muted-slate">Contentment</span>
  </div>
</div>
