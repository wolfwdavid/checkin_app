import { NavLink } from 'react-router';
import { Home, CircleCheck, Calendar, BookOpen, Settings } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/checkin', icon: CircleCheck, label: 'Check-In' },
  { to: '/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/learn', icon: BookOpen, label: 'Learn' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function BottomNav() {
  return (
    <nav
      className="bg-white border-t border-mist-sage"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex justify-around items-center h-16">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium transition-colors duration-200 ${
                isActive ? 'text-harbor-blue' : 'text-muted-slate'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
