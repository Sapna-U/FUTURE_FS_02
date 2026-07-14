'use client';

import { useState } from 'react';

const statuses = [
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'converted', label: 'Converted' },
];

export default function LeadDetailPanel({ lead, onClose, onUpdateStatus, onAddNote, onDelete }) {
  const [note, setNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleAddNote(e) {
    e.preventDefault();
    if (!note.trim()) return;
    setSavingNote(true);
    await onAddNote(lead._id, note);
    setNote('');
    setSavingNote(false);
  }

  async function handleDelete() {
    if (!confirm(`Delete ${lead.name}? This can't be undone.`)) return;
    setDeleting(true);
    await onDelete(lead._id);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink/30" onClick={onClose} />
      <div className="relative panel-slide-in w-full max-w-md h-full bg-panel border-l border-line overflow-y-auto">
        <div className="px-6 py-5 border-b border-line flex items-start justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">{lead.name}</h2>
            <p className="text-sm text-muted mt-0.5">{lead.email}</p>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-xs text-muted border border-line rounded px-2.5 py-1.5 hover:text-ink transition-colors"
          >
            close
          </button>
        </div>

        <div className="px-6 py-5 border-b border-line">
          <p className="font-mono text-[11px] text-muted mb-2">status</p>
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s.key}
                onClick={() => onUpdateStatus(lead._id, s.key)}
                className={`flex-1 text-xs font-medium rounded px-3 py-2 border transition-colors ${
                  lead.status === s.key
                    ? 'bg-teal text-white border-teal'
                    : 'border-line text-muted hover:text-ink'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px] text-muted mt-4">source: {lead.source}</p>
        </div>

        <div className="px-6 py-5">
          <p className="font-mono text-[11px] text-muted mb-3">
            notes & follow-ups ({lead.notes?.length || 0})
          </p>

          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {(!lead.notes || lead.notes.length === 0) && (
              <p className="text-sm text-muted italic">No notes yet.</p>
            )}
            {[...(lead.notes || [])].reverse().map((n, i) => (
              <div key={i} className="bg-panelLight border border-line rounded p-3">
                <p className="text-sm text-ink/90">{n.text}</p>
                <p className="font-mono text-[10px] text-muted mt-1.5">
                  {new Date(n.date).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a follow-up note…"
              className="flex-1 rounded border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-teal transition-colors"
            />
            <button
              type="submit"
              disabled={savingNote}
              className="bg-teal text-white text-xs font-medium rounded px-4 py-2 hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              Add
            </button>
          </form>
        </div>

        <div className="px-6 py-5 border-t border-line mt-auto">
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="font-mono text-xs text-rose border border-rose/30 rounded px-3 py-2 hover:bg-rose/5 transition-colors"
          >
            {deleting ? 'Deleting…' : 'Delete lead'}
          </button>
        </div>
      </div>
    </div>
  );
}
