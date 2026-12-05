import { Link } from 'react-router-dom';
import Seo, { breadcrumbLd, faqLd, graph, SITE_URL, PHONE_TEL, PHONE_DISPLAY, WHATSAPP_URL } from '../../components/Seo';
import { ArrowIcon, WhatsAppIcon, PhoneIcon } from '../../components/Icons';

// Shared template for the SEO landing pages defined in data/seoPages.js
// (city pages, category pages, /faq, /delivery-areas).
export default function LandingPage({ page }) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: page.breadcrumb, path: page.path }];
  const svc = page.service && {
    '@type': 'Service',
    name: page.service.name,
    serviceType: page.service.serviceType,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: [].concat(page.service.areaServed).map(name => ({ '@type': 'City', name })),
    url: `${SITE_URL}${page.path}`,
  };

  return (
    <div className="section lp">
      <Seo title={page.title} description={page.description} path={page.path}
        jsonLd={graph(svc, breadcrumbLd(crumbs), page.faqs?.length ? faqLd(page.faqs) : null)} />
      <div className="container" style={{ maxWidth: 900 }}>
        <nav aria-label="Breadcrumb" className="lp-crumbs">
          <Link to="/">Home</Link><span> / </span><span aria-current="page">{page.breadcrumb}</span>
        </nav>

        <h1 className="lp-h1">{page.h1}</h1>
        <p className="lp-intro">{page.intro}</p>
        <div className="lp-ctas">
          <Link to={page.shopLink?.to || '/products'} className="btn-primary">Order Now <ArrowIcon /></Link>
          <a href={PHONE_TEL} className="btn-outline lp-call"><PhoneIcon /> Call {PHONE_DISPLAY}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon /> WhatsApp</a>
        </div>
        <div className="lp-trust">Local team | About 1 hour | 19+ ID checked | Mississauga, Oakville, Milton</div>

        {page.sections.map(s => (
          <section key={s.h2} className="lp-section">
            <h2>{s.h2}</h2>
            {s.p?.map((t, i) => <p key={i}>{t}</p>)}
            {s.list && <ul>{s.list.map(li => <li key={li}>{li}</li>)}</ul>}
            {s.cards && (
              <div className="lp-cards">
                {s.cards.map(c => <Link key={c.to} to={c.to} className="lp-card"><strong>{c.label}</strong><span>{c.text}</span></Link>)}
              </div>
            )}
            {s.table && (
              <table className="lp-table">
                <thead><tr>{s.table.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{s.table.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
              </table>
            )}
            {s.links && <div className="lp-links">{s.links.map(l => <Link key={l.to} to={l.to}>{l.label} →</Link>)}</div>}
          </section>
        ))}

        {page.faqs?.length > 0 && (
          <section className="lp-section">
            <h2>{page.faqTitle}</h2>
            {page.faqs.map(f => (
              <div key={f.q} className="lp-faq"><h3>{f.q}</h3><p>{f.a}</p></div>
            ))}
          </section>
        )}

        <section className="lp-section lp-bottom">
          <h2>Ready to order?</h2>
          <p>Order online, call or text {PHONE_DISPLAY}, or message us on WhatsApp. 19+ valid government photo ID required at delivery. Please drink responsibly.</p>
          <div className="lp-ctas">
            <Link to={page.shopLink?.to || '/products'} className="btn-primary">Order Now <ArrowIcon /></Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon /> WhatsApp</a>
          </div>
          {page.related?.length > 0 && (
            <div className="lp-links" style={{ marginTop: 20 }}>
              {page.related.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
