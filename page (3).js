'use client';
import { useEffect, useState } from 'react';
import { supabase, INR } from '@/lib/supabase';

export default function AdminHome() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const [{ data: orders }, { count: productCount }] = await Promise.all([
        supabase.from('orders').select('total, status, created_at, full_name, id').order('created_at', { ascending: false }),
        supabase.from('products').select('id', { count: 'exact', head: true })
      ]);
      const paid = (orders || []).filter((o) => ['paid', 'shipped', 'delivered'].includes(o.status));
      const now = new Date(); const month = now.getMonth(); const year = now.getFullYear();
      const monthRevenue = paid.filter((o) => { const d = new Date(o.created_at); return d.getMonth() === month && d.getFullYear() === year; })
        .reduce((s, o) => s + Number(o.total), 0);
      setStats({
        revenue: paid.reduce((s, o) => s + Number(o.total), 0),
        monthRevenue,
        orderCount: (orders || []).length,
        pending: (orders || []).filter((o) => o.status === 'paid').length,
        productCount: productCount || 0,
        recent: (orders || []).slice(0, 6)
      });
    })();
  }, []);

  if (!stats) return <p className="text-smoke">Loading dashboard…</p>;

  const cards = [
    ['Total revenue', INR(stats.revenue)],
    ['This month', INR(stats.monthRevenue)],
    ['Orders', stats.orderCount],
    ['To ship', stats.pending],
    ['Products', stats.productCount]
  ];

  return (
    <div>
      <h1 className="font-display text-2xl">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-smoke">{label}</p>
            <p className="mt-2 font-display text-2xl">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-lg">Recent orders</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-smoke">
            <tr><th className="px-5 py-3">Order</th><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {stats.recent.map((o) => (
              <tr key={o.id}>
                <td className="px-5 py-3 font-medium">#{o.id}</td>
                <td className="px-5 py-3">{o.full_name}</td>
                <td className="px-5 py-3">{INR(o.total)}</td>
                <td className="px-5 py-3 capitalize">{o.status}</td>
              </tr>
            ))}
            {stats.recent.length === 0 && <tr><td colSpan="4" className="px-5 py-8 text-center text-smoke">No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
