import { useEffect } from 'react';

export const SITE_URL = 'https://www.osipp.ca';
export const BRAND = 'OSIPP Delivery';
export const PHONE_DISPLAY = '905-462-2160';
export const PHONE_TEL = 'tel:+19054622160';
export const WHATSAPP_URL = 'https://wa.me/19054622160';

// Upserts a <meta>/<link> tag in <head>, identified by one attribute (name / property / rel).
function upsert(tag, keyAttr, keyVal, valAttr, value) {
  let el = document.head.querySelector(`${tag}[${keyAttr}="${keyVal}"]`);
  if (value == null) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement(tag); el.setAttribute(keyAttr, keyVal); document.head.appendChild(el); }
  el.setAttribute(valAttr, value);
}

/**
 * Per-page SEO: title, description, canonical, robots, Open Graph / Twitter tags and
 * optional page-level JSON-LD. Client-side head management (no extra dependency), so it
 * works with the current CRA build and with any future pre-render step.
 */
export default function Seo(props) { useSeo(props); return null; }

export function useSeo({ title, description, path, image = '/images/logo.png', noindex = false, jsonLd }) {
  const ldString = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    const url = path != null ? `${SITE_URL}${path}` : null;
    if (title) document.title = title;
    upsert('meta', 'name', 'description', 'content', description || null);
    upsert('link', 'rel', 'canonical', 'href', noindex ? null : url);
    upsert('meta', 'name', 'robots', 'content', noindex ? 'noindex, nofollow' : 'index, follow');
    upsert('meta', 'property', 'og:type', 'content', 'website');
    upsert('meta', 'property', 'og:site_name', 'content', BRAND);
    upsert('meta', 'property', 'og:title', 'content', title || null);
    upsert('meta', 'property', 'og:description', 'content', description || null);
    upsert('meta', 'property', 'og:url', 'content', url);
    upsert('meta', 'property', 'og:image', 'content', `${SITE_URL}${image}`);
    upsert('meta', 'property', 'og:locale', 'content', 'en_CA');
    upsert('meta', 'name', 'twitter:card', 'content', 'summary_large_image');

    let script;
    if (ldString) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-ld', '');
      script.text = ldString;
      document.head.appendChild(script);
    }
    return () => { if (script) script.remove(); };
  }, [title, description, path, image, noindex, ldString]);
}

// ── Schema helpers ──
export const breadcrumbLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
});

export const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });

// Fires a GA4/GTM event via dataLayer (GTM is already installed in index.html).
export function trackEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}
