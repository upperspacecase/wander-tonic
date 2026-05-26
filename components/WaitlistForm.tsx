'use client';

import { useState, FormEvent } from 'react';

type State =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (state.kind === 'submitting') return;
    setState({ kind: 'submitting' });
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setState({ kind: 'error', message: data.error ?? 'Something broke.' });
        return;
      }
      setState({ kind: 'success' });
    } catch {
      setState({ kind: 'error', message: 'Network hiccup. Try again.' });
    }
  };

  if (state.kind === 'success') {
    return (
      <div className="rounded-xl border border-line bg-white/60 p-5 backdrop-blur-sm">
        <p className="text-lg text-ink">
          You&rsquo;re on the list. Watch your inbox in the next two weeks.
        </p>
        <p className="mt-2 text-sm text-muted">
          We&rsquo;ll send one note — when the first carton is ready, you decide
          whether the story still holds.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-xl">
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@work.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-14 flex-1 rounded-xl border border-line bg-white px-5 text-base text-ink placeholder:text-muted/70 outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10"
        />
        <button
          type="submit"
          disabled={state.kind === 'submitting'}
          className="group relative h-14 cursor-pointer rounded-xl bg-ember px-7 text-base font-semibold text-paper shadow-[0_8px_24px_-12px_rgba(210,99,42,0.6)] transition duration-200 hover:bg-emberDeep focus:outline-none focus:ring-2 focus:ring-ember/40 focus:ring-offset-2 focus:ring-offset-paper disabled:opacity-70"
        >
          {state.kind === 'submitting' ? 'Adding…' : 'Claim a founder carton'}
        </button>
      </div>
      {state.kind === 'error' && (
        <p className="mt-3 text-sm text-emberDeep">{state.message}</p>
      )}
      <p className="mt-4 text-sm text-muted">
        No caffeine. No nootropics. No focus claims. We email once, when the
        first batch is ready.
      </p>
    </form>
  );
}
