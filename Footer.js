'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('alpha_cookie_consent')) setShow(true);
  }, []);
  const decide = (v) => { localStorage.setItem('alpha_cookie_consent', v); setShow(false); };
  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-xl">
      <p className="text-sm leading-6 text-smoke">
        We use cookies to keep your cart saved, secure checkout, and understand how the store is used.
        Read our <Link href="/cookie-policy" className="font-medium text-alpha underline">cookie policy</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => decide('accepted')} className="btn btn-primary !py-2.5 text-sm">Accept all</button>
        <button onClick={() => decide('essential')} className="btn btn-ghost !py-2.5 text-sm">Essential only</button>
      </div>
    </div>
  );
}
