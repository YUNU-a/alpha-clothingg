'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <footer className="border-t border-line bg-cloud">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Alpha Clothing" width={44} height={44} className="h-10 w-10 object-contain" />
            <span className="font-display text-sm tracking-widest">ALPHA CLOTHING</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-smoke">
            Premium streetwear designed in India. Heavyweight tees, oversized fits, zero compromises.
          </p>
        </div>
        <div>
          <h3 className="font-display text-xs tracking-widest text-ink">SHOP</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-smoke">
            <li><Link className="hover:text-alpha" href="/shop">All products</Link></li>
            <li><Link className="hover:text-alpha" href="/shop?category=t-shirts">T-Shirts</Link></li>
            <li><Link className="hover:text-alpha" href="/shop?category=oversized-tees">Oversized tees</Link></li>
            <li><Link className="hover:text-alpha" href="/shop?category=hoodies">Hoodies</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xs tracking-widest text-ink">SUPPORT</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-smoke">
            <li><Link className="hover:text-alpha" href="/contact">Contact us</Link></li>
            <li><Link className="hover:text-alpha" href="/shipping-policy">Shipping policy</Link></li>
            <li><Link className="hover:text-alpha" href="/refund-policy">Returns &amp; refunds</Link></li>
            <li><Link className="hover:text-alpha" href="/account">My account</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xs tracking-widest text-ink">LEGAL</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-smoke">
            <li><Link className="hover:text-alpha" href="/privacy-policy">Privacy policy</Link></li>
            <li><Link className="hover:text-alpha" href="/terms-and-conditions">Terms &amp; conditions</Link></li>
            <li><Link className="hover:text-alpha" href="/cookie-policy">Cookie policy</Link></li>
            <li><Link className="hover:text-alpha" href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-smoke">
        © {new Date().getFullYear()} Alpha Clothing. All rights reserved. Payments secured by Razorpay.
      </div>
    </footer>
  );
}
