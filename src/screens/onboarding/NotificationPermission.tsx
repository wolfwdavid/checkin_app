import { Bell } from 'lucide-react';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { requestNotificationPermission } from '../../lib/notifications';
import { useNavigate } from 'react-router';

export function NotificationPermission() {
  const store = useOnboardingStore();
  const navigate = useNavigate();

  const handleAllow = async () => {
    await requestNotificationPermission();
    await store.completeOnboarding();
    navigate('/');
  };

  const handleDecline = async () => {
    // D-21: no nag, just move on
    await store.completeOnboarding();
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <Bell className="w-12 h-12 text-harbor-blue mb-6" strokeWidth={1.5} />
      <h2 className="font-display text-[20px] font-semibold text-ink-slate mb-4">
        Stay gently reminded
      </h2>
      <p className="font-body text-base text-muted-slate mb-8 max-w-[280px]">
        We can send you one quiet reminder each day at your chosen time. Nothing else, ever.
      </p>
      <button
        onClick={handleAllow}
        className="w-full max-w-[280px] py-3 bg-harbor-blue text-white font-body text-base rounded-button mb-3"
      >
        Allow reminders
      </button>
      <button
        onClick={handleDecline}
        className="font-body text-[13px] text-muted-slate"
      >
        Not right now
      </button>
    </div>
  );
}
