// Runs before/after `react-scripts build` (see package.json).
//  prebuild : writes public/sitemap.xml (static pages + published blog posts, read-only GET)
//  postbuild: copies build/index.html to build/404.html so Vercel serves the app's
//             "Page not found" screen with a real HTTP 404 for unknown URLs.
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.osipp.ca';
const API = process.env.REACT_APP_API_URL || 'https://osipp-online-api.vercel.app/api';
const PAGES = [
  '/', '/alcohol-delivery-mississauga', '/alcohol-delivery-oakville', '/alcohol-delivery-milton',
  '/beer-delivery', '/wine-delivery', '/liquor-delivery', '/products', '/grocery', '/gifts',
  '/bars-restaurants', '/delivery-areas', '/faq', '/about', '/contact', '/blog',
];
// Used only if the API cannot be reached during the build.
const FALLBACK_POSTS = [
  { slug: 'alcohol-delivery-oakville-milton-guide', lastmod: '2026-11-02' },
  { slug: 'coolers-canned-cocktails-delivery-mississauga', lastmod: '2026-11-02' },
  { slug: 'holiday-party-alcohol-delivery-mississauga-oakville-milton', lastmod: '2026-11-02' },
  { slug: 'grey-cup-party-alcohol-delivery-mississauga', lastmod: '2026-11-02' },
];

async function blogPosts() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(`${API}/blogs`, { signal: ctrl.signal });
    clearTimeout(t);
    const json = await res.json();
    const posts = (json.data || []).filter(p => p.slug && (!p.status || p.status === 'published'))
      .map(p => ({ slug: p.slug, lastmod: String(p.updatedAt || p.publishedAt || '').slice(0, 10) }));
    if (posts.length) return posts;
  } catch (e) { console.warn('[sitemap] blog API unavailable, using fallback list:', e.message); }
  return FALLBACK_POSTS;
}

async function prebuild() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    ...PAGES.map(p => ({ loc: SITE + p, lastmod: today })),
    ...(await blogPosts()).map(p => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: p.lastmod || today })),
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n') + '\n</urlset>\n';
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'sitemap.xml'), xml);
  console.log(`[sitemap] wrote ${urls.length} URLs`);
}

function postbuild() {
  const b = path.join(__dirname, '..', 'build');
  fs.copyFileSync(path.join(b, 'index.html'), path.join(b, '404.html'));
  console.log('[404] build/404.html created');
}

(process.argv[2] === 'post' ? Promise.resolve(postbuild()) : prebuild()).catch(e => { console.error(e); process.exit(1); });
