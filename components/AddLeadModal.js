'use client';

import { useState } from 'react';

export default function AddLeadModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('Website');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Name and email are required');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await onCreate({ name, email, source });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create lead');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-ink/30" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        className="relative fade-in bg-panel border border-line rounded-lg w-full max-w-sm p-6 shadow-lg"
      >
        <h2 className="font-display text-lg font-semibold text-ink mb-5">New Lead</h2>

        <Field label="name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            className="w-full rounded border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-teal transition-colors"
            placeholder="Jane Cooper"
          />
        </Field>

        <Field label="email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-teal transition-colors"
            placeholder="jane@company.com"
          />
        </Field>

        <Field label="source">
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-teal transition-colors"
          >
            <option>Website</option>
            <option>Referral</option>
            <option>Cold Outreach</option>
          </select>
        </Field>

        {error && <p className="text-rose text-xs mt-1 mb-2">{error}</p>}

        <div className="flex gap-2.5 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 font-mono text-xs text-muted border border-line rounded px-4 py-2.5 hover:text-ink transition-colors"
          >
            cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-teal text-white text-sm font-medium rounded px-4 py-2.5 hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {submitting ? 'Adding…' : 'Add lead'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block font-mono text-[11px] text-muted mb-1.5">{label}</label>
      {children}
    </div>
  );
}
