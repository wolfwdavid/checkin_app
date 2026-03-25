import type { ContentmentLog } from '../../db/database';

interface ContentmentCardProps {
  contentment: ContentmentLog | undefined;
}

export function ContentmentCard({ contentment }: ContentmentCardProps) {
  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <p className="mb-2 font-heading text-sm text-harbor-blue">
        Today&apos;s Contentment
      </p>
      {contentment ? (
        <div className="flex items-baseline gap-6">
          <div className="flex flex-col items-center">
            <span className="font-heading text-3xl text-harbor-blue">
              {contentment.level}
            </span>
            <span className="text-xs text-muted-slate">Contentment</span>
          </div>
          {contentment.focus != null && (
            <div className="flex flex-col items-center">
              <span className="font-heading text-3xl text-harbor-blue">
                {contentment.focus}
              </span>
              <span className="text-xs text-muted-slate">Focus</span>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-slate">
          Complete a check-in to see your score
        </p>
      )}
    </div>
  );
}
