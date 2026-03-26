import { useState } from 'react';
import { exportAsJSON, exportAsCSV } from '../../lib/data-export';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { db } from '../../db/database';

export function DataManagement() {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  async function handleExportJSON() {
    try {
      setExportError(null);
      await exportAsJSON();
    } catch {
      setExportError('json');
    }
  }

  async function handleExportCSV() {
    try {
      setExportError(null);
      await exportAsCSV();
    } catch {
      setExportError('csv');
    }
  }

  async function handleDeleteAll() {
    await db.delete();
    await db.open();
    window.location.href = '/onboarding';
  }

  return (
    <div className="space-y-2">
      <button
        onClick={handleExportJSON}
        aria-label="Export all data as JSON file"
        className="h-12 w-full rounded-[14px] bg-harbor-blue font-body text-white"
      >
        Export as JSON
      </button>

      <button
        onClick={handleExportCSV}
        aria-label="Export all data as CSV file"
        className="h-12 w-full rounded-[14px] border border-[#7B9485] bg-white font-body text-[#7B9485]"
      >
        Export as CSV
      </button>

      <button
        onClick={() => setShowDeleteConfirm(true)}
        className="mt-2 h-12 w-full rounded-[14px] border border-[#B94A48] bg-white font-body text-[#B94A48]"
      >
        Delete all my data
      </button>

      {exportError && (
        <div className="mt-2 text-sm text-[#B94A48]">
          <p>Couldn't export your data. Please try again.</p>
          <button
            onClick={exportError === 'json' ? handleExportJSON : handleExportCSV}
            className="mt-1 text-harbor-blue underline"
          >
            Try again
          </button>
        </div>
      )}

      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteAll}
      />
    </div>
  );
}
