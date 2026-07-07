'use client';
import { useEffect, useState } from 'react';
import { supabase, INR } from '@/lib/supabase';

const empty = { name: '', slug: '', description: '', price: '', compare_at_price: '', category_id: '', stock: 20, sizes: 'S,M,L,XL,XXL', is_featured: false, is_active: true, images: [] };
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState(null); // null = list view; object = editing
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('categories').select('*')
    ]);
    setProducts(p || []); setCats(c || []);
  };
  useEffect(() => { load(); }, []);

  const uploadImages = async (files) => {
    setBusy(true); setMsg('Uploading images…');
    const urls = [];
    for (const file of files) {
      const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ''))}.${file.name.split('.').pop()}`;
      const { error } = await supabase.storage.from('products').upload(path, file, { cacheControl: '31536000' });
      if (error) { setMsg(`Upload failed: ${error.message}`); setBusy(false); return; }
      const { data } = supabase.storage.from('products').getPublicUrl(path);
      urls.push(data.publicUrl);
    }
    setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
    setMsg(''); setBusy(false);
  };

  const save = async () => {
    setBusy(true); setMsg('');
    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description,
      price: Number(form.price),
      compare_at_price: form.compare_at_price ? Number(form.compare_at_price) : null,
      category_id: form.category_id ? Number(form.category_id) : null,
      stock: Number(form.stock),
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      images: form.images,
      is_featured: form.is_featured,
      is_active: form.is_active
    };
    const q = form.id
      ? supabase.from('products').update(payload).eq('id', form.id)
      : supabase.from('products').insert(payload);
    const { error } = await q;
    if (error) setMsg(error.message);
    else { setForm(null); await load(); }
    setBusy(false);
  };

  const del = async (id) => {
    if (!confirm('Delete this product permanently?')) return;
    await supabase.from('products').delete().eq('id', id);
    load();
  };

  /* ---------- EDIT / CREATE FORM ---------- */
  if (form) return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl">{form.id ? 'Edit product' : 'New product'}</h1>
      <div className="mt-6 space-y-4">
        <div><label className="label">Name</label>
          <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Price (₹)</label><input type="number" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
          <div><label className="label">Compare-at price (₹, optional)</label><input type="number" className="input" value={form.compare_at_price} onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })} /></div>
          <div><label className="label">Category</label>
            <select className="input" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
              <option value="">— none —</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select></div>
          <div><label className="label">Stock</label><input type="number" className="input" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
        </div>
        <div><label className="label">Sizes (comma separated)</label><input className="input" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} /></div>
        <div><label className="label">Description</label><textarea rows="4" className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>

        <div>
          <label className="label">Images</label>
          <input type="file" accept="image/*" multiple onChange={(e) => uploadImages([...e.target.files])} className="block text-sm" />
          <div className="mt-3 flex flex-wrap gap-3">
            {form.images.map((url, i) => (
              <div key={url} className="relative">
                <img src={url} alt="" className="h-24 w-20 rounded-xl object-cover" />
                <button onClick={() => setForm({ ...form, images: form.images.filter((_, x) => x !== i) })}
                  className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs text-white" aria-label="Remove image">×</button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-6 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Featured on homepage</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Active (visible in store)</label>
        </div>

        {msg && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{msg}</p>}
        <div className="flex gap-3">
          <button onClick={save} disabled={busy || !form.name || !form.price} className="btn btn-primary disabled:opacity-50">{busy ? 'Saving…' : 'Save product'}</button>
          <button onClick={() => setForm(null)} className="btn btn-ghost">Cancel</button>
        </div>
      </div>
    </div>
  );

  /* ---------- LIST VIEW ---------- */
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Products</h1>
        <button onClick={() => setForm({ ...empty })} className="btn btn-accent !py-2.5 text-sm">+ Add product</button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-smoke">
            <tr><th className="px-5 py-3">Product</th><th className="px-5 py-3">Price</th><th className="px-5 py-3">Stock</th><th className="px-5 py-3">Status</th><th className="px-5 py-3"></th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="flex items-center gap-3 px-5 py-3">
                  {p.images?.[0] ? <img src={p.images[0]} alt="" className="h-12 w-10 rounded-lg object-cover" /> : <span className="grid h-12 w-10 place-items-center rounded-lg bg-cloud font-display text-line">α</span>}
                  <span className="font-medium">{p.name}</span>
                  {p.is_featured && <span className="rounded-full bg-alpha-soft px-2 py-0.5 text-[10px] font-semibold text-alpha-dark">FEATURED</span>}
                </td>
                <td className="px-5 py-3">{INR(p.price)}</td>
                <td className={`px-5 py-3 ${p.stock < 5 ? 'font-semibold text-red-600' : ''}`}>{p.stock}</td>
                <td className="px-5 py-3">{p.is_active ? 'Active' : 'Hidden'}</td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => setForm({ ...empty, ...p, price: String(p.price), compare_at_price: p.compare_at_price ? String(p.compare_at_price) : '', category_id: p.category_id ? String(p.category_id) : '', sizes: (p.sizes || []).join(','), images: p.images || [] })} className="text-alpha underline">Edit</button>
                  <button onClick={() => del(p.id)} className="ml-4 text-red-600 underline">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan="5" className="px-5 py-10 text-center text-smoke">No products yet — add your first drop.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
