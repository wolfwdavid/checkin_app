import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

interface TapPosition {
  x: number;
  y: number;
}

interface TapValues {
  contentment: number;
  focus: number;
}

export function ContentmentTapScreen() {
  const navigate = useNavigate();
  const [tapPosition, setTapPosition] = useState<TapPosition | null>(null);
  const [values, setValues] = useState<TapValues | null>(null);

  function handleTap(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(
      0,
      Math.min(1, 1 - (e.clientY - rect.top) / rect.height),
    );
    const focus = Math.round(x * 4) + 1;
    const contentment = Math.round(y * 4) + 1;
    setTapPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setValues({ contentment, focus });
  }

  function handleContinue() {
    if (!values) return;
    navigate(
      `/checkin/confirm?contentment=${values.contentment}&focus=${values.focus}`,
    );
  }

  return (
    <div className="px-5 py-6 flex flex-col gap-4">
      <h2 className="font-heading text-xl text-harbor-blue text-center">
        Tap where you are right now
      </h2>

      <div
        className="w-full aspect-square rounded-card overflow-hidden relative cursor-pointer select-none"
        style={{
          background: 'linear-gradient(135deg, #B8D4E3 0%, #E8D5B7 100%)',
        }}
        onPointerDown={handleTap}
      >
        {/* Corner labels */}
        <span className="absolute top-2 right-3 text-xs text-muted-slate/70">
          Centered + Focused
        </span>
        <span className="absolute bottom-2 left-3 text-xs text-muted-slate/70">
          Low
        </span>

        {/* Y-axis label */}
        <span
          className="absolute left-1 top-1/2 -translate-y-1/2 text-xs text-muted-slate/70"
          style={{
            writingMode: 'vertical-lr',
            transform: 'rotate(180deg) translateX(50%)',
          }}
        >
          Contentment
        </span>

        {/* X-axis label */}
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-slate/70">
          Focus
        </span>

        {/* Tap indicator dot */}
        {tapPosition && values && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute w-10 h-10 rounded-full bg-harbor-blue flex items-center justify-center shadow-lg"
            style={{
              left: tapPosition.x - 20,
              top: tapPosition.y - 20,
            }}
          >
            <span className="text-white text-xs font-heading font-bold">
              {values.contentment}/{values.focus}
            </span>
          </motion.div>
        )}
      </div>

      {values && (
        <div className="text-center text-sm text-muted-slate">
          Contentment: {values.contentment}/5 &middot; Focus: {values.focus}/5
        </div>
      )}

      <button
        onClick={handleContinue}
        disabled={!values}
        className="w-full py-4 rounded-card bg-harbor-blue text-white font-heading text-lg disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continue
      </button>
    </div>
  );
}
