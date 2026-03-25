import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { useCheckInStore } from '../../stores/checkin-store';
import { saveGuidedCheckIn } from '../../lib/checkin-persistence';

export function ContentmentConfirm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const responses = useCheckInStore((s) => s.responses);
  const reset = useCheckInStore((s) => s.reset);

  const contentment = Number(searchParams.get('contentment')) || 3;
  const focus = Number(searchParams.get('focus')) || 3;

  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    const responsesArray = Array.from(responses.values());
    await saveGuidedCheckIn(responsesArray, contentment, focus, note || undefined);
    reset();
    setSaved(true);
    setTimeout(() => navigate('/'), 1500);
  }

  function handleSkip() {
    reset();
    navigate('/');
  }

  return (
    <div className="px-5 py-6 flex flex-col items-center gap-6">
      <h2 className="font-heading text-xl text-harbor-blue">
        Your reflection
      </h2>

      <div className="flex gap-8">
        <div className="text-center">
          <p className="text-3xl font-heading text-harbor-blue">{contentment}</p>
          <p className="text-sm text-muted-slate">Contentment</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-heading text-harbor-blue">{focus}</p>
          <p className="text-sm text-muted-slate">Focus</p>
        </div>
      </div>

      <div className="w-full">
        <label
          htmlFor="reflection-note"
          className="block text-sm text-muted-slate mb-1"
        >
          Anything to add?
        </label>
        <textarea
          id="reflection-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="A thought, a feeling, a word..."
          className="w-full p-3 rounded-card border border-gentle-gray bg-white text-ink-slate font-body text-base resize-none"
          rows={3}
        />
      </div>

      {saved ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-harbor-blue font-body"
        >
          Saved privately on your device
        </motion.p>
      ) : (
        <>
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-4 rounded-card bg-harbor-blue text-white font-heading text-lg disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button
            onClick={handleSkip}
            className="text-muted-slate font-body text-sm underline"
          >
            Skip
          </button>
        </>
      )}
    </div>
  );
}
