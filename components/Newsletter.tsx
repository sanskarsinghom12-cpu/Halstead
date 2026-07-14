'use client';

import { useState, FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Newsletter({ variant = 'section' }: { variant?: 'section' | 'footer' }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (variant === 'footer') {
    return (
      <form onSubmit={onSubmit} className="space-y-3">
        <p className="text-sm text-stone">Get 10% off your first order plus early drop access.</p>
        {submitted ? (
          <p className="flex items-center gap-2 text-sm text-paper">
            <Check size={16} /> You&apos;re on the list.
          </p>
        ) : (
          <>
            <div className="flex items-center border-b border-white/20 focus-within:border-white/60 transition-colors">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="bg-transparent py-2 text-sm w-full outline-none placeholder:text-stone/70"
              />
              <button type="submit" aria-label="Subscribe" className="p-2 hover:opacity-60 transition-opacity">
                <ArrowRight size={16} />
              </button>
            </div>
            {error && <p className="text-xs text-rust">{error}</p>}
          </>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto">
      {submitted ? (
        <div className="flex items-center justify-center gap-2 py-3.5 text-sm">
          <Check size={18} /> Welcome to the list — check your inbox for 10% off.
        </div>
      ) : (
        <>
          <div className="flex items-stretch gap-0 border border-current">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              className={cn(
                'bg-transparent px-4 py-3.5 text-sm w-full outline-none placeholder:opacity-50'
              )}
            />
            <button type="submit" className="btn-primary rounded-none px-6 shrink-0">
              Join
            </button>
          </div>
          {error && <p className="text-xs text-rust mt-2">{error}</p>}
        </>
      )}
    </form>
  );
}
