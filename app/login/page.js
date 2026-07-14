'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }
      router.push('/');
      router.refresh();
    } catch {
      setError('Something went wrong. Try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
        
          <h1 className="font-display text-2xl font-semibold text-ink">Lead Pipeline</h1>
          <p className="text-sm text-muted mt-1">Admin access required</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-panel border border-line rounded-lg p-6 shadow-sm"
        >
          <label className="block font-mono text-xs text-muted mb-2" htmlFor="password">
            password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className="w-full rounded border border-line bg-base px-3 py-2.5 text-sm text-ink outline-none focus:border-teal transition-colors"
            placeholder="••••••••"
          />

          {error && <p className="text-rose text-xs mt-3">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-5 bg-teal text-white text-sm font-medium rounded px-4 py-2.5 hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center font-mono text-[11px] text-muted mt-5">
    
        </p>
      </div>
    </div>
  );
}
