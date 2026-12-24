import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../../components/ProductCard';
import { SearchIcon, ArrowIcon, TruckIcon, CartIcon, MapPinIcon, WhatsAppIcon, ShieldIcon, PhoneIcon } from '../../components/Icons';
import { shuffle } from '../../utils/shuffle';
import { useSeo, graph, faqLd } from '../../components/Seo';

const API = process.env.REACT_APP_API_URL || '/api';

/* ── Category SVGs ── */
const CatBeer = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="14" y="16" width="30" height="44" rx="6" fill="#F5D78E"/>
    <rect x="14" y="16" width="30" height="16" rx="4" fill="#FFF8EB" opacity=".7"/>
    <rect x="44" y="24" width="10" height="22" rx="5" fill="#E8C85A"/>
    <rect x="44" y="24" width="10" height="8" rx="5" fill="#F5E6A8" opacity=".5"/>
    <path d="M22 42h14" stroke="#C8A020" strokeWidth="2" strokeLinecap="round"/>
    <path d="M22 48h10" stroke="#C8A020" strokeWidth="2" strokeLinecap="round" opacity=".5"/>
  </svg>
);
const CatSpirits = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="28" y="6" width="16" height="10" rx="4" fill="#8AAEE8" opacity=".7"/>
    <path d="M24 16h24l3 10H21l3-10z" fill="#B8C8F0" opacity=".6"/>
    <rect x="18" y="26" width="36" height="38" rx="8" fill="#B8C8F0"/>
    <rect x="18" y="26" width="36" height="14" rx="6" fill="#D0DBEF" opacity=".6"/>
    <rect x="24" y="44" width="24" height="14" rx="3" fill="white" opacity=".3"/>
    <path d="M28 50h16" stroke="#6B8FDD" strokeWidth="2" strokeLinecap="round"/>
    <path d="M30 55h12" stroke="#6B8FDD" strokeWidth="1.5" strokeLinecap="round" opacity=".5"/>
  </svg>
);
const CatWine = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <path d="M28 8h16v22c0 10 10 14 10 14H18s10-4 10-14V8z" fill="#9B4D6E"/>
    <path d="M28 8h16v12c0 0-4 6-8 6s-8-6-8-6V8z" fill="#C06888" opacity=".5"/>
    <rect x="33" y="44" width="6" height="14" rx="1.5" fill="#9B4D6E" opacity=".8"/>
    <rect x="26" y="58" width="20" height="5" rx="2.5" fill="#9B4D6E" opacity=".6"/>
  </svg>
);
const CatStore = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="10" y="30" width="52" height="34" rx="4" fill="#7DCBA4"/>
    <path d="M6 30l6-18h48l6 18H6z" fill="#5AB88A"/>
    <rect x="14" y="14" width="8" height="6" rx="3" fill="#4AA87A"/>
    <rect x="50" y="14" width="8" height="6" rx="3" fill="#4AA87A"/>
    <rect x="32" y="14" width="8" height="6" rx="3" fill="#4AA87A"/>
    <rect x="28" y="42" width="16" height="22" rx="3" fill="white" opacity=".6"/>
  </svg>
);


const HOME_FAQS = [
  { q: 'How fast is alcohol delivery?', a: 'Most orders arrive in about 1 hour across Mississauga, Oakville and Milton, depending on your address and the time of day.' },
  { q: 'How much does delivery cost?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout before you pay.' },
  { q: 'Do I need ID for alcohol delivery?', a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID.' },
  { q: 'Which areas do you deliver to?', a: 'We deliver across Mississauga, Oakville and Milton, including Port Credit, Streetsville, Glen Abbey, Bronte, Old Milton and more.' },
];

export default function Home() {
  useSeo({ title: 'Alcohol Delivery Mississauga, Oakville & Milton | OSIPP', description: 'Order beer, wine and spirits with OSIPP Delivery in Mississauga, Oakville and Milton. Delivery to your door for everyday orders, parties and events. 19+ ID required.', path: '/', jsonLd: graph(faqLd(HOME_FAQS)) });
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [search, setSearch] = useState('');
  const [catImgs, setCatImgs] = useState({});

  const cats = [
    { label: 'Beer', to: '/products?cat=Beer', cls: 'beer', img: process.env.PUBLIC_URL + '/images/beer.png', fallback: <CatBeer />, sub: 'Lagers, Ales, Stouts & Craft', store: 'Beer Store' },
    { label: 'Spirits', to: '/products?cat=Whisky', cls: 'spirits',img: process.env.PUBLIC_URL + '/images/wh.png', fallback: <CatSpirits />, sub: 'Whiskey, Vodka, Rum, Gin', store: 'Liquor Store' },
    { label: 'Wine', to: '/products?cat=Wine', cls: 'wine',img: process.env.PUBLIC_URL + '/images/wine.png', fallback: <CatWine />, sub: 'Red, White, Rosé, Champagne', store: 'Liquor Store' },
    { label: 'Convenience', to: '/products?cat=Convenience', cls: 'store', img: process.env.PUBLIC_URL + '/images/4th.png',fallback: <CatStore />, sub: 'Snacks, Mixers, Ice, Cups', store: 'Convenience Store' },
  ];

  useEffect(() => {
    axios.get(`${API}/products?limit=8&badge=Popular`).then(r => setFeatured(shuffle(r.data.data))).catch(() => {});
    axios.get(`${API}/products?limit=8&trending=true`).then(r => setTrending(r.data.data || [])).catch(() => {});
    axios.get(`${API}/promotions?active=true`).then(r => setPromotions(r.data.data || [])).catch(() => {});
    // Pull one representative product image per category for the floating category cards
    ['Beer', 'Spirits', 'Wine', 'Convenience'].forEach(cat => {
      axios.get(`${API}/products?category=${encodeURIComponent(cat)}&limit=6`).then(r => {
        const withImg = (r.data.data || []).find(p => p.image);
        if (withImg) setCatImgs(prev => ({ ...prev, [cat]: withImg.image }));
      }).catch(() => {});
    });
  }, []);

  return (
    <>
      {/* ── Promo Banner ── */}
      {promotions.length > 0 && (
        <div style={{ background: 'var(--gold)', color: 'white', textAlign: 'center', padding: '10px 20px', fontSize: 13, fontWeight: 600 }}>
          {promotions[0].title} — {promotions[0].description}
        </div>
      )}

      {/* ── Hero (Background image) ── */}
      <div className="hero fade-up">
        <img
          className="hero-bg-img"
          src={process.env.PUBLIC_URL + '/hero.png'}
          alt=""
          aria-hidden="true"
        />
        {/* readability overlay — strong on the left (text), clears out on the right (image) */}
        <div className="hero-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div style={{ maxWidth: 620 }}>
            <div className="hero-eyebrow">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ADE80', display: 'inline-block' }} />
              Delivering in Mississauga, Oakville &amp; Milton
            </div>
            <h1 className="hero-title">
              Beer, Wine &amp; Liquor Delivery in <span className="gold">Mississauga</span>
            </h1>
            <p className="hero-subtitle" style={{ marginBottom: 8 }}>
              Alcohol delivery near you in <Link to="/alcohol-delivery-mississauga" className="hero-city-link">Mississauga</Link>, <Link to="/alcohol-delivery-oakville" className="hero-city-link">Oakville</Link> and <Link to="/alcohol-delivery-milton" className="hero-city-link">Milton</Link>.
            </p>
            <p className="hero-subtitle">
              Beer, wine, spirits & convenience store products delivered to your door in about 1 hour. 19+ ID required at delivery.
            </p>
            <div className="hero-ctas">
              <Link to="/products" className="btn-primary">Shop Now <ArrowIcon /></Link>
              <button className="btn-wa" style={{ padding: '13px 22px', fontSize: 15 }}
                onClick={() => window.open('https://wa.me/19054622160', '_blank')}>
                <WhatsAppIcon /> Order via WhatsApp
              </button>
            </div>

            {/* Trust Badges - Flyer Style */}
            <div style={{ display: 'flex', gap: 24, marginTop: 36, flexWrap: 'wrap' }}>
              {[
                { icon: <TruckIcon />, title: 'Delivery starts at $4.99', sub: 'Processing and handling charges apply at checkout' },
                { icon: <PhoneIcon />, title: '905-462-2160', sub: 'Call or text' },
                { icon: <MapPinIcon />, title: '1 Hour', sub: 'Fast delivery' },
              ].map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%',
                    border: '2px solid var(--gold)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0
                  }}>{b.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--black)' }}>{b.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray)' }}>{b.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Search ── */}
      <div className="search-section">
        <div className="container">
          <div className="search-wrap hero-search">
            <SearchIcon />
            <input className="search-input" placeholder="Search for beer, wine, spirits, snacks..."
              value={search} onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && navigate(`/products?search=${search}`)} />
            <button className="btn-search" onClick={() => navigate(`/products?search=${search}`)}><SearchIcon /> Search</button>
          </div>
        </div>
      </div>

      {/* ── Quick Category Bar ── */}
      <div className="container" style={{ padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }}>
          <Link to="/products" className="filter-btn" style={{ textDecoration: 'none', flexShrink: 0 }}>All</Link>
          <Link to="/products?sale=true" className="filter-btn" style={{ textDecoration: 'none', flexShrink: 0, color: 'var(--red)', borderColor: 'var(--red)' }}>🔥 Sale</Link>
          {[
            { key: 'Beer', label: 'Beer' }, { key: 'Whisky', label: 'Whisky' }, { key: 'Vodka', label: 'Vodka' },
            { key: 'Tequila', label: 'Tequila' }, { key: 'Rum', label: 'Rum' }, { key: 'Gin', label: 'Gin' },
            { key: 'Brandy', label: 'Brandy' }, { key: 'Wine', label: 'Wine' }, { key: 'Champagne', label: 'Champagne' },
            { key: 'Liqueurs', label: 'Liqueurs' }, { key: 'SojuSake', label: 'Soju & Sake' },
            { key: 'NonAlcoholic', label: 'Non-Alcoholic' }, { key: 'Convenience', label: 'Convenience' }
          ].map(g => (
            <Link key={g.key} to={`/products?cat=${g.key}`} className="filter-btn" style={{ textDecoration: 'none', flexShrink: 0 }}>{g.label}</Link>
          ))}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--black)', color: 'white', padding: '8px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, flexShrink: 0, whiteSpace: 'nowrap' }}>
            🎁 OSIPPFREE — <span style={{ color: 'var(--gold)' }}>FREE</span> Delivery + <span style={{ color: 'var(--gold)' }}>FREE</span> Cooler Can
          </span>
        </div>
      </div>

      {/* ── Main Sections ── */}
      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="section-title">What can we get you?</div>
            <div className="section-sub">Alcohol, groceries, convenience, gifts &amp; bar and restaurant supply — delivered.</div>
          </div>
          <div className="cat-grid cat-grid-5" style={{ marginTop: 0 }}>
            {[
              { to: '/products', label: 'Alcohol', sub: 'Beer, wine, spirits & RTD', cls: 'wine', img: '/images/alcohal.png' },
              { to: '/grocery', label: 'Grocery Pickup & Delivery', sub: 'Household & seniors — one-time or monthly', cls: 'store', img: '/images/grocery.png' },
              { to: '/products?cat=Convenience', label: 'Convenience', sub: 'Snacks, mixers, ice & more', cls: 'beer', img: '/images/convenience.png' },
              { to: '/gifts', label: 'Gifts', sub: 'Flowers, cards & special occasions', cls: 'spirits', img: '/images/gift.png' },
              { to: '/bars-restaurants', label: 'Bars & Restaurants', sub: 'Order pickup & shopping for your business', cls: 'bars', img: '/images/bars-restaurants.png' },
            ].map(s => (
              <Link key={s.to} to={s.to} className={`cat-card ${s.cls}`} style={{ paddingTop: 26 }}>
                <div style={{ height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                  <img src={process.env.PUBLIC_URL + s.img} alt={s.label} style={{ maxHeight: 96, maxWidth: 120, objectFit: 'contain' }} />
                </div>
                <div className="cat-name">{s.label}</div>
                <div style={{ fontSize: 12, color: 'var(--gray)', lineHeight: 1.5, marginTop: 2 }}>{s.sub}</div>
                <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, color: 'var(--gold-dk)', textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  Explore <ArrowIcon />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Trust Bar ── */}
      <div style={{ background: 'white', padding: '18px 0', borderTop: '1px solid var(--gray-lt)', borderBottom: '1px solid var(--gray-lt)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
          {[
            { icon: <TruckIcon />, text: 'Delivery from $4.99 — Processing and handling charges apply at checkout' },
            { icon: <ShieldIcon />, text: '19+ ID Verified' },
            { icon: <MapPinIcon />, text: 'Mississauga, Oakville & Milton' },
            { icon: <WhatsAppIcon />, text: 'WhatsApp Support' },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 600, color: 'var(--gray)' }}>
              <span style={{ color: 'var(--gold)' }}>{t.icon}</span>{t.text}
            </div>
          ))}
        </div>
      </div>

      {/* ── Categories ── */}
      <div className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="section-title">Shop by Category</div>
            <div className="section-sub">Beer Store, Liquor Store & Convenience Store</div>
            <div className="section-sub" style={{ fontSize: 13, marginTop: 6 }}>OSIPP is an independent pickup and delivery service and is not part of LCBO or The Beer Store.</div>
          </div>
          <div className="cat-grid">
            {cats.map(c => (
              <Link key={c.label} to={c.to} className={`cat-card ${c.cls}`}>
                <div className="cat-img">
                  {c.img ? <img src={c.img} alt={c.label} loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} />
                    : catImgs[c.label] ? <img src={catImgs[c.label]} alt={c.label} loading="lazy" />
                    : c.fallback}
                </div>
                <div className="cat-name">{c.label}</div>
                <div style={{ fontSize: 12, color: 'var(--gray)', lineHeight: 1.5, marginTop: 2 }}>{c.sub}</div>
                <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, color: 'var(--gold-dk)', textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  {c.store} <ArrowIcon />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured Products ── */}
      {featured.length > 0 && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
              <div>
                <div className="section-title">Popular Products</div>
                <div className="section-sub">Best sellers this week</div>
              </div>
              <Link to="/products" className="btn-outline">View All <ArrowIcon /></Link>
            </div>
            <div className="prod-grid">
              {featured.slice(0, 8).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </div>
      )}

      {/* ── Trending Now (admin-curated) ── */}
      {trending.length > 0 && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
              <div>
                <div className="section-title">🔥 Trending Now</div>
                <div className="section-sub">Hand-picked by our team</div>
              </div>
              <Link to="/products" className="btn-outline">View All <ArrowIcon /></Link>
            </div>
            <div className="prod-grid">
              {trending.slice(0, 8).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </div>
      )}

      {/* ── How it works ── */}
      <div className="how-section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 className="section-title" style={{ color: 'white' }}>How OSIPP Delivery Works</h2>
            <div style={{ color: 'rgba(255,255,255,.45)', fontSize: 15, marginTop: 8 }}>Delivery in 4 simple steps</div>
          </div>
          <div className="how-grid">
            {[
              { n: '01', icon: <SearchIcon />, t: 'Browse & Search', d: 'Find your favourite beers, spirits, wines and more from 3 local stores.' },
              { n: '02', icon: <CartIcon />, t: 'Add to Cart', d: 'Select products, pick quantities and review your order before checkout.' },
              { n: '03', icon: <MapPinIcon />, t: 'Enter Address', d: 'Provide your Mississauga, Oakville or Milton address. Choose cash, card or Interac.' },
              { n: '04', icon: <TruckIcon />, t: '1 Hour Delivery', d: 'We pick, pack and deliver to your door. 19+ ID required at delivery.' },
            ].map(s => (
              <div key={s.n} className="how-step">
                <div className="how-num">{s.n}</div>
                <div className="how-step-icon">{s.icon}</div>
                <div className="how-step-title">{s.t}</div>
                <div className="how-step-text">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SEO text sections ── */}
      <div className="section">
        <div className="container lp" style={{ maxWidth: 900 }}>
          <section className="lp-section" style={{ marginTop: 0 }}>
            <h2>What we deliver</h2>
            <p>OSIPP Delivery is a local delivery service for beer, wine, spirits and convenience items. Order a cold 24-pack for game night, a bottle of red for dinner, whisky or tequila for a party, or mixers, ice and snacks to go with it, all in one order. We also offer grocery and pharmacy pickup for seniors and gift and flower delivery.</p>
            <div className="lp-cards">
              <Link to="/beer-delivery" className="lp-card"><strong>Beer delivery</strong><span>Cases, tall cans and craft beer</span></Link>
              <Link to="/wine-delivery" className="lp-card"><strong>Wine delivery</strong><span>Red, white, rosé and sparkling</span></Link>
              <Link to="/liquor-delivery" className="lp-card"><strong>Liquor delivery</strong><span>Whisky, vodka, rum, tequila, gin</span></Link>
              <Link to="/grocery" className="lp-card"><strong>Senior grocery</strong><span>Grocery and pharmacy pickup</span></Link>
              <Link to="/gifts" className="lp-card"><strong>Gift delivery</strong><span>Flowers and gift baskets</span></Link>
            </div>
          </section>
          <section className="lp-section">
            <h2>How fast is delivery?</h2>
            <p>We offer same day alcohol delivery in Mississauga, Oakville and Milton, with fast alcohol delivery in Mississauga and alcohol delivered to your door. Most orders arrive in about 1 hour.</p>
            <p>The 1 hour time applies when you order during our delivery hours, your address is in our delivery area and the items are in stock at local stores. Large orders, bad weather and busy times can take longer, and we will tell you if your order will be late. Delivery starts at $4.99, and 19+ ID is checked at the door.</p>
            <Link to="/products" className="btn-primary">Order Now</Link>
          </section>
          <section className="lp-section">
            <h2>Areas we serve</h2>
            <p>We deliver across Mississauga, Oakville and Milton. Most orders arrive in about 1 hour, and delivery starts at $4.99 with processing and handling shown at checkout. From condos near Square One to family homes in Glen Abbey and Hawthorne Village, our local drivers bring your order to the door.</p>
            <div className="lp-links">
              <Link to="/alcohol-delivery-mississauga">Alcohol delivery Mississauga →</Link>
              <Link to="/alcohol-delivery-oakville">Alcohol delivery Oakville →</Link>
              <Link to="/alcohol-delivery-milton">Alcohol delivery Milton →</Link>
              <Link to="/delivery-areas">All delivery areas →</Link>
            </div>
          </section>
          <section className="lp-section">
            <h2>Why order with OSIPP</h2>
            <p>We are a local team, not a faceless app. You can call or text 905-462-2160 or message us on WhatsApp and talk to a real person about your order. You can combine beer, wine, spirits and convenience items in a single delivery, and we deliver responsibly: every order is handed only to someone 19 or older with valid government photo ID, and never left at the door.</p>
          </section>
          <section className="lp-section">
            <h2>Frequently asked questions</h2>
            {HOME_FAQS.map(f => <div key={f.q} className="lp-faq"><h3>{f.q}</h3><p>{f.a}</p></div>)}
            <div className="lp-links" style={{ marginTop: 12 }}><Link to="/faq">See all delivery FAQs →</Link></div>
          </section>
        </div>
      </div>

      {/* ── CTA Banner ── */}
      <div style={{ background: 'var(--cream)', padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--font-d)', fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, letterSpacing: '-0.8px', marginBottom: 12 }}>
            Ready to Order?
          </h2>
          <p style={{ color: 'var(--gray)', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
            Call or text <strong>905-462-2160</strong> or order online. Delivery starts at $4.99 — processing and handling charges apply at checkout. Delivery in about 1 hour to Mississauga, Oakville &amp; Milton.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/products" className="btn-primary" style={{ padding: '15px 32px', fontSize: 16 }}>Browse Products <ArrowIcon /></Link>
            <button className="btn-wa" style={{ padding: '15px 24px', fontSize: 14 }}
              onClick={() => window.open('https://wa.me/19054622160', '_blank')}>
              <WhatsAppIcon /> Order on WhatsApp
            </button>
          </div>
          <div style={{ marginTop: 20, fontSize: 12, color: 'var(--gray)' }}>
            19+ Only. Valid government ID required at delivery. Drink responsibly.
          </div>
        </div>
      </div>
    </>
  );
}
