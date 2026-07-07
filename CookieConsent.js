import Link from 'next/link';
import { INR } from '@/lib/supabase';

export default function ProductCard({ p }) {
  const off = p.compare_at_price && Number(p.compare_at_price) > Number(p.price)
    ? Math.round((1 - p.price / p.compare_at_price) * 100) : 0;
  return (
    <Link href={`/product/${p.slug}`} data-reveal className="product-card group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cloud">
        {p.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center font-display text-6xl text-line">α</div>
        )}
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-alpha px-2.5 py-1 font-mono text-xs font-medium text-white">-{off}%</span>
        )}
        {p.stock === 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-white">Sold out</span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <h3 className="text-sm font-medium leading-snug group-hover:text-alpha">{p.name}</h3>
        <div className="shrink-0 text-right">
          <p className="text-sm font-semibold">{INR(p.price)}</p>
          {off > 0 && <p className="text-xs text-smoke line-through">{INR(p.compare_at_price)}</p>}
        </div>
      </div>
    </Link>
  );
}
