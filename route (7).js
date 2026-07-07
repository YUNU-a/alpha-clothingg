import { createClient } from '@supabase/supabase-js';

export const revalidate = 3600;

export default async function sitemap() {
  const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alphaclothing.in';
  const staticPages = ['', '/shop', '/about', '/contact', '/privacy-policy',
    '/terms-and-conditions', '/shipping-policy', '/refund-policy', '/cookie-policy', '/disclaimer']
    .map((p) => ({ url: `${SITE}${p}`, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.7 }));

  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    const { data } = await supabase.from('products').select('slug').eq('is_active', true);
    const productPages = (data || []).map((p) => ({
      url: `${SITE}/product/${p.slug}`, changeFrequency: 'weekly', priority: 0.8
    }));
    return [...staticPages, ...productPages];
  } catch {
    return staticPages;
  }
}
