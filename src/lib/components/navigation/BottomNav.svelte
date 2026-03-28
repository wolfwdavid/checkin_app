<script lang="ts">
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import { Home, CircleCheck, Calendar, BookOpen, Settings } from 'lucide-svelte';

  const tabs = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/checkin', icon: CircleCheck, label: 'Check-In' },
    { href: '/calendar', icon: Calendar, label: 'Calendar' },
    { href: '/learn', icon: BookOpen, label: 'Learn' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  function isActive(href: string): boolean {
    const path = page.url.pathname.replace(base, '') || '/';
    if (href === '/') return path === '/';
    return path.startsWith(href);
  }
</script>

<nav
  class="bg-white border-t border-mist-sage"
  style="padding-bottom: env(safe-area-inset-bottom, 0px)"
>
  <div class="flex justify-around items-center h-16">
    {#each tabs as { href, icon: Icon, label }}
      {@const active = isActive(href)}
      <a
        href="{base}{href}"
        class="flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium transition-colors duration-200 {active
          ? 'text-harbor-blue'
          : 'text-muted-slate'}"
      >
        <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
        <span>{label}</span>
      </a>
    {/each}
  </div>
</nav>
