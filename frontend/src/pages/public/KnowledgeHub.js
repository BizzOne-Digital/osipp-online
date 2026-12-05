import { useParams, Link, Navigate } from 'react-router-dom';
import knowledgeHub from '../../data/knowledgeHub';
import { ArrowIcon } from '../../components/Icons';
import { useSeo, graph, faqLd, breadcrumbLd, SITE_URL } from '../../components/Seo';

export default function KnowledgeHub() {
  const { slug } = useParams();
  const guide = knowledgeHub[slug];

  useSeo(guide ? {
    title: `${guide.title} | OSIPP Delivery`,
    description: guide.metaDescription,
    path: `/learn/${slug}`,
    jsonLd: graph(
      { '@type': 'Article', headline: guide.title, description: guide.metaDescription, publisher: { '@id': `${SITE_URL}/#business` }, mainEntityOfPage: `${SITE_URL}/learn/${slug}` },
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: guide.title, path: `/learn/${slug}` }]),
      guide.qa?.length ? faqLd(guide.qa) : null,
    ),
  } : { title: 'OSIPP Delivery', noindex: true });

  if (!guide) return <Navigate to="/products" replace />;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <div style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 20 }}>
          <Link to="/" style={{ color: 'var(--gray)', textDecoration: 'none' }}>Home</Link>
          <span> / </span>
          <span style={{ color: 'var(--black)', fontWeight: 600 }}>{guide.title}</span>
        </div>

        <div className="section-header" style={{ textAlign: 'left' }}>
          <h1 className="section-title">{guide.title}</h1>
          <div className="section-sub">{guide.intro}</div>
        </div>

        {guide.shopLink && (
          <Link to={guide.shopLink.to} className="btn-primary" style={{ display: 'inline-flex', marginBottom: 28 }}>
            {guide.shopLink.label} <ArrowIcon />
          </Link>
        )}

        <div style={{ display: 'grid', gap: 14 }}>
          {guide.qa.map((item, i) => (
            <div key={i} className="adm-table-wrap" style={{ padding: '18px 20px' }}>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>{item.q}</div>
              <div style={{ fontSize: 13.5, color: 'var(--gray)', lineHeight: 1.7 }}>{item.a}</div>
            </div>
          ))}
        </div>

        {guide.shopLink && (
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to={guide.shopLink.to} className="btn-primary">{guide.shopLink.label} <ArrowIcon /></Link>
          </div>
        )}

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1.5px solid var(--gray-lt)' }}>
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12 }}>More Knowledge Hub Guides</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {Object.keys(knowledgeHub).filter(s => s !== slug).map(s => (
              <Link key={s} to={`/learn/${s}`} style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--gray)', border: '1.5px solid var(--gray-lt)', borderRadius: 20, padding: '6px 14px', textDecoration: 'none' }}>
                {knowledgeHub[s].title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
