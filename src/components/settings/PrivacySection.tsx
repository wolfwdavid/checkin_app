import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { db } from '../../db/database';
import { NO_COLLECTION_LIST } from '../../content/privacy-details';
import { Toggle } from './Toggle';

export function PrivacySection() {
  const [expanded, setExpanded] = useState(false);
  const researchPref = useLiveQuery(() => db.preferences.get('researchDataOptIn'));
  const researchOptIn = (researchPref?.value as boolean) ?? false;

  const handleResearchToggle = async (checked: boolean) => {
    await db.preferences.put({ key: 'researchDataOptIn', value: checked });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-label={expanded ? 'Hide privacy details' : 'Show privacy details'}
        className="flex items-center justify-between w-full min-h-[48px] py-3"
      >
        <span className="font-body text-base text-ink-slate">What we never collect</span>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-muted-slate" />
        </motion.span>
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <ul className="list-disc pl-5 pb-3 space-y-1">
              {NO_COLLECTION_LIST.map((item) => (
                <li key={item} className="font-body text-base text-ink-slate">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <Toggle
        label="Anonymous research data"
        description="Share anonymized usage patterns to help improve the method"
        checked={researchOptIn}
        onChange={handleResearchToggle}
      />
    </>
  );
}
