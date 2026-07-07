'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

const nav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/orders', label: 'Orders' }
];

export default function AdminLayout({ children }) {
  const [state, setState] = useState('checking'); // checking | ok | denied
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data?.user) { router.replace('/account'); return; }
      const { data: prof } = await supabase.from('profiles').select('role').eq('id', data.user.id).single();
      setState(prof?.role === 'admin' ? 'ok' : 'denied');
    })();
  }, [router]);

  if (state === 'checking') return <div className="grid min-h-screen place-items-center text-smoke">Verifying admin access…</div>;
  if (state === 'denied') return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <h1 className="font-display text-2xl">Admins only</h1>
        <p className="mt-2 text-sm text-smoke">This account doesn't have admin access. If it should, set your role to 'admin' in the Supabase profiles table.</p>
        <Link href="/" className="btn btn-primary mt-6">Back to store</Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-cloud">
      <aside className="hidden w-60 shrink-0 border-r border-line bg-white p-5 md:block">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Alpha Clothing" width={36} height={36} className="h-8 w-8 object-contain" />
          <span className="font-display text-xs tracking-widest">ALPHA ADMIN</span>
        </Link>
        <nav className="mt-8 space-y-1">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${pathname === n.href ? 'bg-ink text-white' : 'text-smoke hover:bg-cloud hover:text-ink'}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="mt-8 block px-4 text-sm text-smoke underline hover:text-alpha">← View store</Link>
      </aside>
      <div className="flex-1">
        <div className="flex items-center gap-2 overflow-x-auto border-b border-line bg-white px-4 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${pathname === n.href ? 'bg-ink text-white' : 'bg-cloud text-smoke'}`}>{n.label}</Link>
          ))}
        </div>
        <div className="p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
