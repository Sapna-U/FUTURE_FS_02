'use client';

import { useEffect, useState } from 'react';
import TopBar from './TopBar';
import LeadCard from './LeadCard';
import AddLeadModal from './AddLeadModal';
import LeadDetailPanel from './LeadDetailPanel';

const columns = [
  { key: 'new', label: 'New', dot: 'bg-teal' },
  { key: 'contacted', label: 'Contacted', dot: 'bg-amber' },
  { key: 'converted', label: 'Converted', dot: 'bg-ink' },
];

export default function Board() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [activeLead, setActiveLead] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    setLoading(true);
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load leads');
      setLeads(data.leads || []);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function createLead(payload) {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to create lead');
    setLeads((prev) => [data.lead, ...prev]);
  }

  async function updateStatus(id, status) {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l._id === id ? data.lead : l)));
      setActiveLead(data.lead);
    }
  }

  async function addNote(id, note) {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    });
    const data = await res.json();
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l._id === id ? data.lead : l)));
      setActiveLead(data.lead);
    }
  }

  async function deleteLead(id) {
    const res = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l._id !== id));
      setActiveLead(null);
    }
  }

  return (
    <div className="min-h-screen">
      <TopBar total={leads.length} onAddClick={() => setShowAdd(true)} />

      <main className="max-w-content mx-auto px-6 sm:px-8 py-8">
        {error && (
          <div className="bg-rose/5 border border-rose/30 rounded-lg p-4 mb-6">
            <p className="text-sm text-rose">{error}</p>
            <p className="text-xs text-muted mt-1">
              Check that <span className="font-mono">MONGODB_URI</span> is set correctly in{' '}
              <span className="font-mono">.env.local</span>.
            </p>
          </div>
        )}

        {loading ? (
          <p className="font-mono text-sm text-muted">Loading leads…</p>
        ) : (
          <div className="grid sm:grid-cols-3 gap-5">
            {columns.map((col) => {
              const items = leads.filter((l) => l.status === col.key);
              return (
                <div key={col.key}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                    <p className="font-mono text-xs text-muted">
                      {col.label} · {items.length}
                    </p>
                  </div>
                  <div className="space-y-3 min-h-[120px]">
                    {items.map((lead) => (
                      <LeadCard
                        key={lead._id}
                        lead={lead}
                        onClick={() => setActiveLead(lead)}
                      />
                    ))}
                    {items.length === 0 && (
                      <div className="border border-dashed border-line rounded-lg p-6 text-center">
                        <p className="text-xs text-muted">No leads here yet</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {showAdd && (
        <AddLeadModal onClose={() => setShowAdd(false)} onCreate={createLead} />
      )}

      {activeLead && (
        <LeadDetailPanel
          lead={activeLead}
          onClose={() => setActiveLead(null)}
          onUpdateStatus={updateStatus}
          onAddNote={addNote}
          onDelete={deleteLead}
        />
      )}
    </div>
  );
}
