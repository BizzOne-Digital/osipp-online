import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PHONE_TEL, WHATSAPP_URL, trackEvent } from './Seo';

// Sticky bottom bar on mobile (Order / Call / WhatsApp) + site-wide GA4 click tracking
// for every tel: and wa.me link or window.open WhatsApp button.
export default function MobileActionBar() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) trackEvent('click_to_call', { link_url: href });
      else if (href.includes('wa.me/')) trackEvent('whatsapp_click', { link_url: href });
    };
    document.addEventListener('click', onClick, true);
    // Existing buttons open WhatsApp via window.open — track those too.
    const origOpen = window.open;
    window.open = function (url, ...rest) {
      if (typeof url === 'string' && url.includes('wa.me/')) trackEvent('whatsapp_click', { link_url: url });
      return origOpen.call(window, url, ...rest);
    };
    return () => { document.removeEventListener('click', onClick, true); window.open = origOpen; };
  }, []);

  return (
    <div className="mobile-action-bar">
      <Link to="/products" className="mab-btn mab-order">Order</Link>
      <a href={PHONE_TEL} className="mab-btn mab-call">Call</a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mab-btn mab-wa">WhatsApp</a>
    </div>
  );
}
