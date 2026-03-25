import { Outlet } from 'react-router';
import { useCheckInStore } from '../../stores/checkin-store';
import { useEffect } from 'react';

export function CheckInScreen() {
  const reset = useCheckInStore((s) => s.reset);
  useEffect(() => {
    reset();
  }, [reset]);
  return <Outlet />;
}
