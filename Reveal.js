'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';

const links = [
  { href: '/shop', label: 'Shop' },
  { href: '/shop?category=oversized-tees', label: 'Oversized' },
  { href: '/shop?category=hoodies', label: 'Hoodies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Alpha Clothing home">
          <Image src="/logo.png" alt="Alpha Clothing" width={40} height={40} className="h-9 w-9 object-contain" />
          <span className="font-display text-sm tracking-widest">ALPHA</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-sm font-medium text-smoke transition-colors hover:text-alpha">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/account" aria-label="Account" className="rounded-full p-2 hover:bg-cloud">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative rounded-full p-2 hover:bg-cloud">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 7h12l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H9a1.8 1.8 0 0 1-1.8-1.8L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-alpha text-[11px] font-bold text-white">{count}</span>
            )}
          </Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded-full p-2 hover:bg-cloud md:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}/></svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base font-medium hover:bg-cloud">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
