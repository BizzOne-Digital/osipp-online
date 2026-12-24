import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSeo } from '../../components/Seo';

const API = process.env.REACT_APP_API_URL || '/api';

export default function Blog() {
  useSeo({ title: 'Drinks, Party & Gifting Guides | OSIPP Delivery Blog', description: 'Beer, whisky and wine guides, party checklists and gifting ideas from OSIPP, a local delivery service serving Mississauga, Oakville and Milton.', path: '/blog' });
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/blogs`).then(r => setPosts(r.data?.data || [])).catch(() => setPosts([])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 1000 }}>
        <div className="section-header" style={{ textAlign: 'left', marginBottom: 24 }}>
          <h1 className="section-title">OSIPP Guides and Tips</h1>
          <div className="section-sub" style={{ textAlign: 'left' }}>Practical guides on drinks, party planning and gifting from the local delivery team at OSIPP, serving Mississauga, Oakville and Milton.</div>
        </div>
        {loading ? <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" /></div> : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--gray)' }}>No posts yet. Check back soon.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 22 }}>
            {posts.map(p => (
              <Link key={p._id} to={`/blog/${p.slug}`} className="adm-table-wrap" style={{ display: 'block', overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
                {p.image && <img src={p.image} alt={p.title} style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />}
                <div style={{ padding: '16px 18px' }}>
                  {p.publishedAt && <div style={{ fontSize: 12, color: 'var(--gray)', marginBottom: 6 }}>{new Date(p.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>}
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6, color: 'var(--black)' }}>{p.title}</div>
                  {p.excerpt && <div style={{ fontSize: 13.5, color: 'var(--gray)', lineHeight: 1.6 }}>{p.excerpt}</div>}
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="lp-links" style={{ marginTop: 32 }}>
          <Link to="/grocery">Grocery delivery for seniors →</Link>
          <Link to="/delivery-areas">Our delivery areas →</Link>
        </div>
      </div>
    </div>
  );
}
