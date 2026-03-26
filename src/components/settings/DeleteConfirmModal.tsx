import { AnimatePresence, motion } from 'motion/react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({ isOpen, onClose, onConfirm }: DeleteConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-slate/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            role="alertdialog"
            aria-labelledby="delete-heading"
            aria-describedby="delete-body"
            className="mx-4 max-w-sm rounded-[20px] bg-white p-6"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-heading" className="font-heading text-xl text-ink-slate">
              Delete all data?
            </h2>
            <p id="delete-body" className="mt-3 text-muted-slate">
              This will permanently erase all your check-ins, contentment logs, and preferences. You will start fresh as a new user. This cannot be undone.
            </p>
            <button
              onClick={onConfirm}
              className="mt-6 h-12 w-full rounded-[14px] bg-[#B94A48] font-body text-white"
            >
              Yes, delete everything
            </button>
            <button
              onClick={onClose}
              className="mt-2 h-12 w-full rounded-[14px] border border-[#E8EEE9] bg-white font-body text-ink-slate"
            >
              Keep my data
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
