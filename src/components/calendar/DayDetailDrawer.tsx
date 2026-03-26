import { useState } from 'react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';
import { X, Heart, Target } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useDayDetails } from '../../hooks/useCheckInData';
import {
  updateContentmentLog,
  deleteCheckIn,
  deleteContentmentLog,
} from '../../lib/checkin-persistence';

interface DayDetailDrawerProps {
  isOpen: boolean;
  date: string;
  onClose: () => void;
}

export function DayDetailDrawer({ isOpen, date, onClose }: DayDetailDrawerProps) {
  const { checkIns, contentment } = useDayDetails(date);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editLevel, setEditLevel] = useState(0);
  const [editFocus, setEditFocus] = useState(0);
  const [editWord, setEditWord] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [showUpdated, setShowUpdated] = useState(false);
  const [noteExpanded, setNoteExpanded] = useState(false);
  const dragControls = useDragControls();

  const displayDate = (() => {
    try {
      return format(parseISO(date), 'EEEE, MMMM d');
    } catch {
      return date;
    }
  })();

  const hasData = (checkIns && checkIns.length > 0) || (contentment && contentment.length > 0);

  const startEdit = (log: { id?: number; level: number; focus?: number; word?: string; note?: string }) => {
    setEditId(log.id ?? null);
    setEditLevel(log.level);
    setEditFocus(log.focus ?? 0);
    setEditWord(log.word ?? '');
    setEditNote(log.note ?? '');
    setIsEditing(true);
    setSaveError(null);
  };

  const handleUpdate = async () => {
    if (editId === null) return;
    try {
      await updateContentmentLog(editId, {
        level: editLevel,
        focus: editFocus || undefined,
        word: editWord || undefined,
        note: editNote || undefined,
      });
      setIsEditing(false);
      setSaveError(null);
      setShowUpdated(true);
      setTimeout(() => setShowUpdated(false), 2000);
    } catch {
      setSaveError("Couldn't save your entry. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      // Delete all check-ins and contentment logs for this day
      if (checkIns) {
        for (const ci of checkIns) {
          if (ci.id !== undefined) await deleteCheckIn(ci.id);
        }
      }
      if (contentment) {
        for (const cl of contentment) {
          if (cl.id !== undefined) await deleteContentmentLog(cl.id);
        }
      }
      setShowDeleteConfirm(false);
      setDeleteError(null);
      onClose();
    } catch {
      setDeleteError("Couldn't delete this entry. Please try again.");
    }
  };

  const handleDragEnd = (_event: unknown, info: { offset: { y: number } }) => {
    if (info.offset.y > 150) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-ink-slate/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[20px] overflow-y-auto"
            style={{ maxHeight: '75vh', minHeight: '40vh' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="y"
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-9 h-1 rounded-full bg-mist-sage" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-4 pb-3">
              <h2 className="font-display text-xl font-semibold text-ink-slate">
                {displayDate}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="p-1 text-muted-slate"
              >
                <X size={20} />
              </button>
            </div>

            <div className="h-px bg-mist-sage mx-4" />

            {/* Content */}
            <div className="px-4 py-4 space-y-4">
              {!hasData && (
                <p className="text-muted-slate font-body text-base">
                  A quiet day. Nothing logged.
                </p>
              )}

              {/* Check-in entries */}
              {checkIns?.map((ci) => (
                <div key={ci.id ?? ci.completedAt} className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-body ${
                      ci.type === 'guided'
                        ? 'bg-harbor-blue text-white'
                        : 'bg-mist-sage text-ink-slate'
                    }`}
                  >
                    {ci.type === 'guided' ? 'Guided check-in' : 'Quick log'}
                  </span>
                  <span className="font-body text-sm text-muted-slate">
                    {format(new Date(ci.completedAt), 'h:mm a')}
                  </span>
                </div>
              ))}

              {/* Contentment entries */}
              {!isEditing &&
                contentment?.map((cl) => (
                  <div key={cl.id ?? cl.recordedAt} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Heart size={16} className="text-sand-gold fill-sand-gold" />
                      <span className="font-body text-base text-ink-slate">
                        {cl.level} out of 5
                      </span>
                    </div>
                    {cl.focus !== undefined && cl.focus !== null && (
                      <div className="flex items-center gap-2">
                        <Target size={16} className="text-harbor-blue" />
                        <span className="font-body text-base text-ink-slate">
                          {cl.focus} out of 5
                        </span>
                      </div>
                    )}
                    {cl.word && (
                      <p className="font-body text-base text-ink-slate">
                        &ldquo;{cl.word}&rdquo;
                      </p>
                    )}
                    {cl.note && (
                      <div>
                        <p
                          className={`font-body text-base text-ink-slate ${
                            !noteExpanded ? 'line-clamp-2' : ''
                          }`}
                        >
                          {cl.note}
                        </p>
                        {cl.note.length > 80 && (
                          <button
                            type="button"
                            onClick={() => setNoteExpanded(!noteExpanded)}
                            className="text-sm text-harbor-blue mt-1"
                          >
                            {noteExpanded ? 'Show less' : 'Show more'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}

              {/* Edit mode */}
              {isEditing && (
                <div className="space-y-3">
                  <div>
                    <label className="font-body text-[13px] text-muted-slate uppercase tracking-wide">
                      Contentment
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={editLevel}
                      onChange={(e) => setEditLevel(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
                    />
                  </div>
                  <div>
                    <label className="font-body text-[13px] text-muted-slate uppercase tracking-wide">
                      Focus
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={editFocus}
                      onChange={(e) => setEditFocus(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
                    />
                  </div>
                  <div>
                    <label className="font-body text-[13px] text-muted-slate uppercase tracking-wide">
                      Word
                    </label>
                    <input
                      type="text"
                      value={editWord}
                      onChange={(e) => setEditWord(e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base"
                    />
                  </div>
                  <div>
                    <label className="font-body text-[13px] text-muted-slate uppercase tracking-wide">
                      Note
                    </label>
                    <textarea
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      rows={3}
                      className="w-full mt-1 px-3 py-2 border border-mist-sage rounded-lg font-body text-base resize-none"
                    />
                  </div>
                  {saveError && (
                    <div className="text-muted-slate font-body text-base">
                      <p>{saveError}</p>
                      <button
                        type="button"
                        onClick={handleUpdate}
                        className="text-harbor-blue mt-1"
                      >
                        Try again
                      </button>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleUpdate}
                      className="flex-1 py-2 bg-harbor-blue text-white rounded-lg font-body text-base"
                    >
                      Update entry
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setSaveError(null);
                      }}
                      className="flex-1 py-2 border border-sage-stone text-sage-stone rounded-lg font-body text-base"
                    >
                      Discard changes
                    </button>
                  </div>
                </div>
              )}

              {/* Updated toast */}
              {showUpdated && (
                <p className="text-harbor-blue font-body text-base text-center">Updated</p>
              )}

              {/* Actions */}
              {hasData && !isEditing && (
                <>
                  <div className="h-px bg-mist-sage" />
                  <div className="flex items-center gap-4">
                    {contentment && contentment.length > 0 && (
                      <button
                        type="button"
                        onClick={() => startEdit(contentment[0])}
                        className="py-2 px-4 border border-sage-stone text-sage-stone rounded-lg font-body text-base"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="font-body text-base"
                      style={{ color: '#B94A48' }}
                    >
                      Delete
                    </button>
                  </div>

                  {/* Delete confirmation */}
                  {showDeleteConfirm && (
                    <div className="space-y-2 p-3 bg-soft-paper rounded-lg">
                      <p className="font-body text-base text-ink-slate">
                        Delete this entry? This cannot be undone.
                      </p>
                      {deleteError && (
                        <div className="text-muted-slate font-body text-base">
                          <p>{deleteError}</p>
                          <button
                            type="button"
                            onClick={handleDelete}
                            className="text-harbor-blue mt-1"
                          >
                            Try again
                          </button>
                        </div>
                      )}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={handleDelete}
                          className="font-body text-base font-medium"
                          style={{ color: '#B94A48' }}
                        >
                          Yes, delete
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowDeleteConfirm(false);
                            setDeleteError(null);
                          }}
                          className="font-body text-base text-muted-slate"
                        >
                          Keep entry
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
