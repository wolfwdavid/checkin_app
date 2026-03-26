import { Heart } from 'lucide-react';

export function CalendarLegend() {
  return (
    <div className="flex items-center gap-4 mt-4">
      {/* Guided check-in */}
      <div className="flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-harbor-blue" />
        <span className="font-body text-[13px] text-muted-slate">Check-in</span>
      </div>

      {/* Quick log */}
      <div className="flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full border-[1.5px] border-harbor-blue" />
        <span className="font-body text-[13px] text-muted-slate">Quick log</span>
      </div>

      {/* Contentment */}
      <div className="flex items-center gap-2">
        <Heart size={8} className="text-sand-gold fill-sand-gold" />
        <span className="font-body text-[13px] text-muted-slate">Contentment</span>
      </div>
    </div>
  );
}
