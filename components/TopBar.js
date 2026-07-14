'use client';

import { useRouter } from 'next/navigation';

export default function TopBar({ total, onAddClick }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.push('/login');
    router.refresh();
  }

  return (
    <header className="border-b border-line bg-panel">
      <div className="max-w-content mx-auto px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
        <div>
          
          <h1 className="font-display text-xl font-semibold text-ink mt-0.5">
            Lead Pipeline
            <span className="font-mono text-xs text-muted font-normal ml-2">
              {total} lead{total === 1 ? '' : 's'}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onAddClick}
            className="bg-teal text-white text-sm font-medium rounded px-4 py-2 hover:opacity-90 transition-opacity"
          >
            + New Lead
          </button>
          <button
            onClick={handleLogout}
            className="font-mono text-xs text-muted border border-line rounded px-3 py-2 hover:text-ink hover:border-ink/30 transition-colors"
          >
            logout
          </button>
        </div>
      </div>
    </header>
  );
}
