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
  '/bars-restaurants', '/parties-events', '/delivery-areas', '/faq', '/about', '/contact', '/blog',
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

// ---- Pre-render (E9): each page gets its own title, description, canonical and H1 in the first HTML.
// React replaces the #root content when it loads, and useSeo updates the same head tags in place.
const SRC = path.join(__dirname, '..', 'src');
const OTHER_PAGES = { // route -> [page file, H1 text as shown on the page]
  '/products': ['Products', 'Shop Beer, Wine and Spirits'],
  '/grocery': ['Grocery', 'Grocery Delivery and Pharmacy Pickup for Seniors in Mississauga, Oakville and Milton'],
  '/gifts': ['Gifts', 'Gift and Flower Delivery in Mississauga, Oakville and Milton'],
  '/bars-restaurants': ['BarsRestaurants', 'Your stock. We handle the rest.'],
  '/about': ['About', 'About OSIPP Delivery'],
  '/contact': ['Contact', 'Contact OSIPP Delivery'],
  '/blog': ['Blog', 'OSIPP Guides and Tips'],
};
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function landingPages() {
  let code = fs.readFileSync(path.join(SRC, 'data', 'seoPages.js'), 'utf8')
    .replace(/export const /g, 'const ').replace(/export default seoPages;?/, 'module.exports = seoPages;');
  const m = { exports: {} };
  new Function('module', code)(m);
  return Object.values(m.exports).map(p => ({ route: p.path, title: p.title, description: p.description, h1: p.h1 }));
}
function otherPages() {
  return Object.entries(OTHER_PAGES).map(([route, [file, h1]]) => {
    const src = fs.readFileSync(path.join(SRC, 'pages', 'public', file + '.js'), 'utf8');
    const seo = (src.match(/useSeo\(\{[\s\S]*?path:/) || [''])[0];
    const t = seo.match(/title:\s*'([^']+)'/), d = seo.match(/description:\s*'([^']+)'/);
    if (!t || !d) throw new Error(`[prerender] title/description not found in ${file}.js`);
    return { route, title: t[1], description: d[1], h1 };
  });
}

function render(html, p) {
  const url = SITE + p.route;
  const set = (re, tag) => { if (!re.test(html)) throw new Error(`[prerender] tag missing: ${re}`); html = html.replace(re, tag); };
  set(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  set(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}"/>`);
  html = html.replace('</head>', `<link rel="canonical" href="${url}"/><meta property="og:title" content="${esc(p.title)}"/><meta property="og:description" content="${esc(p.description)}"/><meta property="og:url" content="${url}"/></head>`);
  set(/<div id="root"><\/div>/, `<div id="root"><h1 style="font:700 28px/1.3 sans-serif;max-width:900px;margin:40px auto;padding:0 20px">${esc(p.h1)}</h1></div>`);
  return html;
}

function postbuild() {
  const b = path.join(__dirname, '..', 'build');
  const base = fs.readFileSync(path.join(b, 'index.html'), 'utf8');
  fs.writeFileSync(path.join(b, '404.html'), base);
  console.log('[404] build/404.html created');
  const pages = [...landingPages(), ...otherPages()];
  for (const p of pages) {
    const dir = path.join(b, p.route.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), render(base, p));
  }
  // Home page: canonical + H1 in the root index.html
  fs.writeFileSync(path.join(b, 'index.html'), render(base, { route: '/', title: base.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, '&'),
    description: base.match(/<meta name="description" content="([^"]*)"/)[1], h1: 'Beer, Wine & Liquor Delivery in Mississauga' }));
  console.log(`[prerender] wrote ${pages.length + 1} pages`);
}

(process.argv[2] === 'post' ? Promise.resolve(postbuild()) : prebuild()).catch(e => { console.error(e); process.exit(1); });
