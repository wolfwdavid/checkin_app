<script lang="ts">
  import { METHOD_STEPS } from '$lib/content/method-steps';
</script>

<div class="divide-y divide-mist-sage">
  {#each METHOD_STEPS as step (step.id)}
    <div data-testid="step-{step.id}" class="flex gap-4 py-4">
      <!-- Letter circle -->
      <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand-gold">
        <span class="font-heading text-base font-semibold text-harbor-blue">
          {step.letter}
        </span>
      </div>

      <!-- Step content -->
      <div class="min-w-0">
        <p class="font-body text-base text-ink-slate">{step.name}</p>
        <p class="font-body text-[13px] italic text-muted-slate">
          {step.headline}
        </p>
        <p class="mt-1 font-body text-base leading-relaxed text-muted-slate">
          {step.body}
        </p>
      </div>
    </div>
  {/each}
</div>
