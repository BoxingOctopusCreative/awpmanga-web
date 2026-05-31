'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function AgeGate() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setPending(true);
    setError(null);
    try {
      const res = await fetch('/api/age-verification', { method: 'POST' });
      if (!res.ok) {
        setError('Something went wrong. Please try again.');
        return;
      }
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="awp-container">
      <div className="awp-page-title">Age verification</div>
      <div className="awp-page-content awp-age-gate">
        <p>
          This section lists books intended for adults. You must be at least 18 years old to view this
          content.
        </p>
        <div className="awp-age-gate-actions">
          <button type="button" className="awp-age-gate-btn awp-age-gate-btn--primary" onClick={handleConfirm} disabled={pending}>
            {pending ? 'Please wait…' : 'I am 18 or older'}
          </button>
          <Link href="/books" className="awp-age-gate-btn awp-age-gate-btn--secondary">
            Leave
          </Link>
        </div>
        {error ? (
          <p className="awp-age-gate-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
