'use client';
import { useEffect, useState } from 'react';
import { supabase, INR } from '@/lib/supabase';

export default function Account() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data?.user || null);
    if (data?.user) {
      const [{ data: prof }, { data: ords }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', data.user.id).single(),
        supabase.from('orders').select('*').eq('user_id', data.user.id).order('created_at', { ascending: false })
      ]);
      setProfile(prof); setOrders(ords || []);
    }
  };
  useEffect(() => { load(); }, []);

  const submit = async () => {
    setMsg(''); setBusy(true);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: form.email, password: form.password,
          options: { data: { full_name: form.name } }
        });
        if (error) throw error;
        setMsg('Account created! Check your email if confirmation is required, then log in.');
        setMode('login');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (error) throw error;
        await load();
      }
    } catch (e) { setMsg(e.message); }
    setBusy(false);
  };

  if (!user) return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl">{mode === 'login' ? 'Log in' : 'Create account'}</h1>
      <div className="mt-8 space-y-4">
        {mode === 'signup' && (
          <div><label className="label" htmlFor="n">Full name</label>
            <input id="n" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        )}
        <div><label className="label" htmlFor="e">Email</label>
          <input id="e" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="label" htmlFor="p">Password</label>
          <input id="p" type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        {msg && <p className="rounded-xl bg-alpha-soft px-4 py-3 text-sm text-alpha-dark">{msg}</p>}
        <button onClick={submit} disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
          {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
        <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMsg(''); }} className="w-full text-center text-sm text-smoke underline hover:text-alpha">
          {mode === 'login' ? "New here? Create an account" : 'Already have an account? Log in'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">My account</h1>
          <p className="mt-1 text-sm text-smoke">{profile?.full_name || user.email}</p>
        </div>
        <div className="flex gap-3">
          {profile?.role === 'admin' && <a href="/admin" className="btn btn-accent !py-2.5 text-sm">Admin dashboard</a>}
          <button onClick={async () => { await supabase.auth.signOut(); setUser(null); setOrders([]); }} className="btn btn-ghost !py-2.5 text-sm">Log out</button>
        </div>
      </div>

      <h2 className="mt-12 font-display text-xl">Order history</h2>
      {orders.length === 0 ? (
        <p className="mt-4 text-sm text-smoke">No orders yet — your future favourites are in the <a href="/shop" className="text-alpha underline">shop</a>.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="rounded-2xl border border-line p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-semibold">Order #{o.id}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${o.status === 'delivered' ? 'bg-green-100 text-green-700' : o.status === 'cancelled' || o.status === 'refunded' ? 'bg-red-100 text-red-700' : 'bg-alpha-soft text-alpha-dark'}`}>{o.status}</span>
              </div>
              <p className="mt-1 text-xs text-smoke">{new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              <ul className="mt-3 space-y-1 text-sm text-smoke">
                {o.items.map((i, idx) => <li key={idx}>{i.name} · {i.size} × {i.qty}</li>)}
              </ul>
              <p className="mt-3 text-sm font-semibold">Total {INR(o.total)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
