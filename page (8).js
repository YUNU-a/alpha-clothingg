export default function robots() {
  const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alphaclothing.in';
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/checkout', '/cart', '/account'] }],
    sitemap: `${SITE}/sitemap.xml`
  };
}
