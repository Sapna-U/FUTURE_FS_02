'use client';

const sourceColors = {
  Website: 'text-teal',
  Referral: 'text-amber',
  'Cold Outreach': 'text-muted',
};

export default function LeadCard({ lead, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-panel border border-line rounded-lg p-4 hover:border-teal/60 hover:shadow-sm transition-all"
    >
      <p className="font-medium text-ink text-sm truncate">{lead.name}</p>
      <p className="text-xs text-muted truncate mt-0.5">{lead.email}</p>
      <div className="flex items-center justify-between mt-3">
        <span
          className={`font-mono text-[10px] ${sourceColors[lead.source] || 'text-muted'}`}
        >
          {lead.source}
        </span>
        {lead.notes?.length > 0 && (
          <span className="font-mono text-[10px] text-muted border border-line rounded px-1.5 py-0.5">
            {lead.notes.length} note{lead.notes.length === 1 ? '' : 's'}
          </span>
        )}
      </div>
    </button>
  );
}
