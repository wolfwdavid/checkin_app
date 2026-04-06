<script lang="ts">
  import { page } from '$app/state';
  import { base } from '$app/paths';
</script>

<div class="min-h-screen bg-soft-paper flex flex-col items-center justify-center px-6 text-center">
  <h1 class="font-heading text-3xl text-harbor-blue mb-3">
    Something went wrong
  </h1>
  <p class="font-body text-base text-muted-slate mb-6">
    {page.error?.message ?? 'An unexpected error occurred.'}
  </p>
  <a
    href="{base}/"
    class="px-6 py-3 bg-harbor-blue text-white rounded-full font-body text-base"
  >
    Return home
  </a>
</div>
