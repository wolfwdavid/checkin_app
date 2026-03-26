import type { ReactNode } from 'react';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <section>
      <h2 className="text-[13px] font-semibold text-harbor-blue uppercase tracking-wide mb-2 px-1">
        {title}
      </h2>
      <div className="rounded-card bg-white shadow-card divide-y divide-mist-sage px-4">
        {children}
      </div>
    </section>
  );
}
