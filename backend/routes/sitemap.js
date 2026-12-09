// GET /sitemap.xml — read-only: lists static public pages, knowledge-hub guides and
// published blog posts. Never writes to the database.
const router = require('express').Router();
const BlogPost = require('../models/BlogPost');

const SITE = 'https://www.osipp.ca';
const STATIC_PAGES = [
  '/', '/products', '/grocery', '/gifts', '/about', '/contact', '/blog', '/faq', '/delivery-areas',
  '/alcohol-delivery-mississauga', '/alcohol-delivery-oakville', '/alcohol-delivery-milton',
  '/beer-delivery', '/wine-delivery', '/liquor-delivery', '/grocery-terms', '/bars-restaurants',
];
// Keep in sync with frontend/src/data/knowledgeHub.js keys.
const LEARN_SLUGS = ['beer', 'canadian-whisky', 'scotch-whisky', 'tequila', 'vodka', 'cocktails', 'canadian-whisky-vs-scotch-vs-bourbon', 'alcohol-comparison'];
// Bump when static page content changes.
const STATIC_LASTMOD = '2026-12-06';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const day = (d) => new Date(d).toISOString().slice(0, 10);

router.get('/', async (req, res) => {
  let posts = [];
  try {
    posts = await BlogPost.find({ status: 'published' }).select('slug updatedAt publishedAt createdAt').lean();
  } catch (e) { /* still serve static URLs if the DB is unavailable */ }
  const urls = [
    ...STATIC_PAGES.map(p => ({ loc: SITE + p, lastmod: STATIC_LASTMOD })),
    ...LEARN_SLUGS.map(s => ({ loc: `${SITE}/learn/${s}`, lastmod: STATIC_LASTMOD })),
    ...posts.filter(p => p.slug).map(p => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: day(p.updatedAt || p.publishedAt || p.createdAt || Date.now()) })),
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map(u => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')
    + '\n</urlset>\n';
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.send(xml);
});

module.exports = router;
