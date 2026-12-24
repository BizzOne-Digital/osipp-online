import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { ArrowIcon } from '../../components/Icons';
import { useSeo, graph, faqLd } from '../../components/Seo';
import { trackEvent } from '../../components/Seo';

const API = process.env.REACT_APP_API_URL || '/api';
const GIFT_FEE = 13.99;

const GIFT_FAQS = [
  { q: 'How much is gift delivery?', a: 'The gift delivery fee is $13.99. The cost of the gift itself is arranged and paid separately when we confirm the details.' },
  { q: 'Which areas do you deliver gifts to?', a: 'Mississauga, Oakville and Milton.' },
  { q: 'Can I send a gift to someone else?', a: "Yes. Enter the recipient's delivery address and add a note on the form." },
];

export default function Gifts() {
  useSeo({ title: 'Gift & Flower Delivery Mississauga | OSIPP Delivery', description: 'Send flowers, gift baskets and special-occasion gifts across Mississauga, Oakville and Milton. Simple request form, delivery fee $13.99. Order today.', path: '/gifts', jsonLd: graph(faqLd(GIFT_FAQS)) });
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '', email: user?.email || '',
    address: user?.address || '', city: user?.city || 'Mississauga', postalCode: user?.postalCode || '',
    giftDetails: '', preferredDate: '', notes: ''
  });
  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = async () => {
    if (!form.name || !form.phone) return alert('Please enter your name and phone');
    if (!form.giftDetails) return alert('Please tell us what gift you would like');
    if (!form.address) return alert('Please enter your delivery address');
    setLoading(true);
    try {
      trackEvent('generate_lead', { form_name: 'gift' });
      const res = await axios.post(`${API}/services/checkout`, {
        serviceType: 'gift',
        customer: { name: form.name, phone: form.phone, email: form.email, address: form.address, city: form.city, postalCode: form.postalCode },
        giftDetails: form.giftDetails, preferredDate: form.preferredDate, notes: form.notes
      });
      window.location.href = res.data.url; // redirect to Stripe Checkout
    } catch (err) { alert(err.response?.data?.message || 'Could not start checkout'); setLoading(false); }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="section-header" style={{ textAlign: 'center' }}>
          <h1 className="section-title">Gift and Flower Delivery in Mississauga, Oakville and Milton</h1>
        </div>
        <div className="lp" style={{ marginBottom: 24 }}>
          <p className="lp-intro">Send flowers, gift baskets, cards and special-occasion gifts across Mississauga, Oakville and Milton. Tell us what you would like and where it should go, and we arrange delivery.</p>
          <p className="lp-intro">Ideal for birthdays, anniversaries, new babies and holidays. The delivery fee is $13.99; the gift itself is arranged and paid separately when we confirm the details.</p>
          <section className="lp-section" style={{ marginTop: 20 }}>
            <h2>How it works</h2>
            <ol>
              <li>Fill in the request form.</li>
              <li>We confirm the gift, date and cost with you.</li>
              <li>We deliver on your chosen date.</li>
            </ol>
          </section>
        </div>
        <div className="adm-table-wrap" style={{ padding: 24 }}>
          <div className="form-group">
            <label className="form-label">What gift would you like?</label>
            <textarea className="form-input" rows={4} value={form.giftDetails} onChange={e => upd('giftDetails', e.target.value)}
              placeholder="Flowers, a greeting card, a Christmas tree, or anything for a special occasion — tell us the details." style={{ resize: 'vertical' }} />
            <div style={{ fontSize: 12, color: 'var(--gray)', marginTop: 6 }}>e.g. Flowers, Cards, Christmas Tree, birthday/anniversary specials.</div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Name *</label><input className="form-input" value={form.name} onChange={e => upd('name', e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Phone *</label><input className="form-input" value={form.phone} onChange={e => upd('phone', e.target.value)} /></div>
          </div>
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Delivery Address</label><input className="form-input" value={form.address} onChange={e => upd('address', e.target.value)} /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">City</label><input className="form-input" value={form.city} onChange={e => upd('city', e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Preferred date</label><input className="form-input" type="date" value={form.preferredDate} onChange={e => upd('preferredDate', e.target.value)} /></div>
          </div>
          <div className="form-group"><label className="form-label">Notes</label><input className="form-input" value={form.notes} onChange={e => upd('notes', e.target.value)} placeholder="Message on card, timing, budget..." /></div>
          <div style={{ background: 'var(--cream)', borderRadius: 10, padding: '12px 16px', marginBottom: 16, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}>
            <span>Gift Delivery Fee</span><span>${GIFT_FEE.toFixed(2)}</span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--gray)', marginBottom: 14 }}>The cost of the gift item itself is arranged and paid separately when we confirm the details with you.</div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={submit} disabled={loading}>{loading ? 'Redirecting...' : `Pay $${GIFT_FEE.toFixed(2)} & Request Gift`} <ArrowIcon /></button>
        </div>
        <div className="lp">
          <section className="lp-section">
            <h2>Wine gift delivery in Mississauga</h2>
            <p>Want to send a bottle instead of flowers? Choose a wine, champagne or spirit in our shop and enter the recipient's address at checkout. We deliver wine gifts across Mississauga, Oakville and Milton.</p>
            <h3>Corporate wine and alcohol gifts</h3>
            <p>For corporate wine delivery in the GTA and corporate alcohol gift delivery for clients or staff, call, text or WhatsApp 905-462-2160 with your list, addresses and dates, and we will confirm the price and delivery plan.</p>
            <p><strong>19+ ID required.</strong> The person receiving an alcohol gift must be 19 or older and show valid government photo ID. We do not leave alcohol at the door.</p>
            <Link to="/products?cat=Wine" className="btn-primary">Shop wine gifts</Link>
          </section>
          <section className="lp-section">
            <h2>Frequently asked questions</h2>
            {GIFT_FAQS.map(f => <div key={f.q} className="lp-faq"><h3>{f.q}</h3><p>{f.a}</p></div>)}
          </section>
        </div>
      </div>
    </div>
  );
}
