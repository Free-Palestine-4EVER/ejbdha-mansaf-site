import type { APIRoute } from 'astro';

// Crawlers read this outside the site's own runtime, so every <loc> must be a
// fully-qualified absolute URL built from the real origin + the configured base.
export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://Free-Palestine-4EVER.github.io')).origin;
  const base = import.meta.env.BASE_URL; // '/ejbdha-mansaf-site/'
  const abs = (p: string) => `${origin}${base}${p}`;

  const pages = [
    { loc: abs('ar/'), priority: '1.0' },
    { loc: abs('en/'), priority: '0.9' },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(
    (p) => `  <url>
    <loc>${p.loc}</loc>
    <changefreq>monthly</changefreq>
    <priority>${p.priority}</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${abs('ar/')}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs('en/')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('ar/')}"/>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
