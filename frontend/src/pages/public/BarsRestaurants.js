import { useState, useEffect } from 'react';
import { useSeo, graph, breadcrumbLd, faqLd, SITE_URL, trackEvent } from '../../components/Seo';

// Bars & Restaurants (B2B) page. Orders are NOT saved anywhere: each form builds a WhatsApp
// message and opens WhatsApp — nothing is sent until the customer presses Send there.
// Etobicoke and Brampton are served for this B2B channel only.

const PHONE = '19054622160';
const PHONE_DISPLAY = '905-462-2160';
const WA = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const SMS = `sms:+${PHONE}`;
const B2B_CITIES = 'Mississauga, Oakville, Milton, Etobicoke & Brampton';

const PRICING = [
  ['1–3 cases', '$18.99', '$15.99', '$34.98'],
  ['4–5 cases', '$27.99', '$15.99', '$43.98'],
  ['6–10 cases', '$45.99', '$28.99', '$74.98'],
  ['11–15 cases', '$59.99', '$28.99', '$88.98'],
  ['16–20 cases', '$75.99', '$35.99', '$111.98'],
];


const FAQ_GROUPS = [
  { title: 'Services, pricing and delivery', items: [
    ['What services does OSIPP offer?', 'We collect prepaid alcohol orders and deliver them to your establishment. You can also send us your shopping list and request our shopping and delivery service.'],
    ['Which areas do you serve?', 'Mississauga, Oakville, Milton, Etobicoke and Brampton.'],
    ['Can you collect an order we have already paid for?', 'Yes. Send us the pickup location, order reference, delivery address and preferred time. We confirm pickup requirements before booking.'],
    ['Can you shop for our restaurant?', 'Yes. Send your product list, sizes and quantities. We confirm availability, product costs, service fees and purchase arrangements before accepting your request.'],
    ["Can OSIPP shop using our establishment's liquor licence number?", "Yes. If you would like us to shop under your establishment's liquor licence, please provide your licence number so we can confirm purchase requirements and arrange shopping."],
    ['Whose name should we provide when placing a prepaid pickup order?', "Contact OSIPP before placing your order to request the pickup person's name. We will provide the name for you to add as the authorized pickup person when ordering with the retailer, helping avoid any delays or interruptions at the pickup location."],
  ] },
  { title: 'Pricing & payment', items: [
    ['How much does the service cost?', 'Prepaid pickup and delivery: 1-3 cases $18.99, 4-5 cases $27.99, 6-10 cases $45.99, 11-15 cases $59.99, 16-20 cases $75.99. Shopping and delivery: 1-3 cases $34.98, 4-5 cases $43.98, 6-10 cases $74.98, 11-15 cases $88.98, 16-20 cases $111.98. All prices are in CAD. Service prices include any applicable taxes. Alcohol and other product costs are separate.', 'cost'],
    ['Do we pay the shopping fee for a prepaid order?', 'No. If your order is already purchased and ready for collection, you pay only the prepaid pickup and delivery fee.'],
    ['Can you handle more than 20 cases?', 'Contact us with your order details for a quote and availability.'],
    ['How does payment work?', "No payment is needed to submit a request. We prefer cash or e-transfer to avoid card processing charges. Any applicable credit card surcharge will be disclosed before payment. For prepaid pickup, your products are paid for separately through your establishment's authorized account."],
    ['How is payment calculated when you shop under our liquor licence?', "We shop under your establishment's liquor licence number and let you know the final product total after shopping, along with our shopping and delivery fees. You can then choose how you would like to pay: cash, e-transfer or a secure payment link. Card payments through the payment link may incur processing fees, which will be disclosed before payment."],
  ] },
  { title: 'Booking & delivery', items: [
    ['Do you charge extra for last-minute requests?', 'We do not charge extra for last-minute requests. Last-minute requests depend on driver availability, store hours and order readiness.'],
    ['How quickly can you deliver?', 'We confirm an estimated delivery time before booking, based on your order size, pickup location, destination and driver availability.'],
    ['Does submitting a form confirm our booking?', 'No. Your booking is confirmed once OSIPP has reviewed and accepted the details, pricing and timing.'],
    ['How do we place a request?', 'Use either service form on our website, or text or WhatsApp 905-462-2160. Send your business name, delivery address, order details and preferred time.'],
    ['What happens after we complete the website form?', 'You review your details and continue to WhatsApp. Press Send in WhatsApp to send your request to OSIPP.'],
    ['Can we arrange regular deliveries?', 'Contact us with your preferred days, typical order size and pickup locations to discuss recurring delivery arrangements.'],
    ['Does OSIPP provide a receipt for the products purchased?', 'Yes, we provide a product receipt with every purchase. Please let us know when placing your order if you require a detailed, itemized receipt.'],
    ['Does the OSIPP driver help unload the products?', "The driver's responsibility is to pick up or shop for your requested order and bring it to your delivery location. A staff member must be available to unload the cases and check them against the order list before the driver leaves."],
    ['When is payment required?', 'After shopping, we share your final total. E-transfer and payment-link payments must be completed before delivery. For cash orders, the driver collects payment at the delivery location. Any applicable card processing fees will be disclosed before payment.'],
  ] },
];
const ALL_FAQS = FAQ_GROUPS.flatMap(g => g.items);
const CASE_SIZES = [
  ['Bottles of 750 mL or less', 'A pack of 12 or 20 bottles'],
  ['Bottles of 1 L, 1.5 L or 1.75 L', 'A pack of 6 or 8 bottles'],
  ['Beer or coolers (cans or bottles)', 'A pack of 15, 24 or 28 cans/bottles'],
];

const TIME_OPTIONS = ['As soon as possible', 'Morning (9am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 8pm)'];
const READY_OPTIONS = ['Yes, it is ready now', 'It will be ready later today', 'Not sure yet'];

const PICKUP_FIELDS = [
  { k: 'bar', label: 'Bar / restaurant name', req: true },
  { k: 'contact', label: 'Contact name', req: true },
  { k: 'phone', label: 'Phone number', req: true, type: 'tel' },
  { k: 'address', label: 'Restaurant delivery address', req: true, ph: 'Street address, city and postal code' },
  { k: 'store', label: 'Pickup store / depot and address', req: true, ph: 'Store name and full pickup address' },
  { k: 'ref', label: 'Order / reference number', ph: 'If available' },
  { k: 'date', label: 'Preferred date', req: true, type: 'date' },
  { k: 'time', label: 'Preferred time', req: true, options: TIME_OPTIONS },
  { k: 'ready', label: 'Is the order ready for pickup?', req: true, options: READY_OPTIONS, ph: 'Select status' },
  { k: 'notes', label: 'Order details / delivery notes', area: true, ph: 'Beer, wine or spirits? Any stairs, loading instructions or preferred time window?' },
];

const SHOP_FIELDS = [
  { k: 'bar', label: 'Bar / restaurant name', req: true },
  { k: 'phone', label: 'Phone number', req: true, type: 'tel' },
  { k: 'address', label: 'Delivery address', req: true, ph: 'Street address, city and postal code' },
  { k: 'list', label: 'Shopping list', req: true, area: true, ph: 'Product names, sizes and quantities. Add a preferred store or substitutions, if any.' },
  { k: 'date', label: 'Date needed', req: true, type: 'date' },
  { k: 'when', label: 'When do you need it?', req: true, options: TIME_OPTIONS },
];

const FORMS = {
  pickup: {
    title: 'Request an order pickup',
    sub: 'Required fields are marked *. No payment needed to request.',
    fields: PICKUP_FIELDS,
    confirm: 'I understand OSIPP will confirm the price, timing and pickup requirements before accepting this request.',
    cta: 'Review pickup request',
    footnote: 'Next, review your request and send it to OSIPP on WhatsApp. Nothing is sent until you press Send in WhatsApp. Last-minute pickups depend on driver availability and order readiness. Alcohol is purchased separately through your establishment\'s authorized account.',
    heading: 'ORDER PICKUP REQUEST (Bars & Restaurants)',
  },
  shop: {
    title: 'We shop for you',
    sub: 'A quick request for your restaurant. Required fields are marked *.',
    fields: SHOP_FIELDS,
    cta: 'Review shopping request',
    footnote: 'We confirm item availability, product costs, shopping and delivery fees, and purchase arrangements before accepting your request. Nothing is sent until you press Send in WhatsApp.',
    heading: 'WE SHOP FOR YOU REQUEST (Bars & Restaurants)',
  },
};

function RequestModal({ type, onClose }) {
  const cfg = FORMS[type];
  const [form, setForm] = useState({});
  const [agree, setAgree] = useState(false);
  const [review, setReview] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const filled = cfg.fields.filter(f => (form[f.k] || '').trim());
  const message = [cfg.heading, '', ...filled.map(f => `${f.label}: ${form[f.k].trim()}`)].join('\n');

  const goReview = () => {
    const missing = cfg.fields.find(f => f.req && !(form[f.k] || '').trim());
    if (missing) return setError(`Please fill in: ${missing.label}`);
    if (cfg.confirm && !agree) return setError('Please tick the confirmation box.');
    setError(''); setReview(true);
  };

  const send = () => {
    trackEvent('generate_lead', { form_name: `b2b_${type}` });
    window.open(WA(message), '_blank', 'noopener');
  };

  return (
    <div className="b2b-overlay" onClick={onClose}>
      <div className="b2b-modal" role="dialog" aria-modal="true" aria-label={cfg.title} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="b2b-close" onClick={onClose}>Close</button>
        </div>
        <h2 className="b2b-modal-title">{review ? 'Review your request' : cfg.title}</h2>

        {!review ? (
          <>
            <p className="b2b-modal-sub">{cfg.sub}</p>
            {cfg.fields.map(f => (
              <label key={f.k} className="b2b-field">
                <span>{f.label}{f.req && ' *'}</span>
                {f.options ? (
                  <select value={form[f.k] || ''} onChange={e => set(f.k, e.target.value)}>
                    <option value="">{f.ph || 'Select a time'}</option>
                    {f.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : f.area ? (
                  <textarea rows={4} placeholder={f.ph} value={form[f.k] || ''} onChange={e => set(f.k, e.target.value)} />
                ) : (
                  <input type={f.type || 'text'} placeholder={f.ph} value={form[f.k] || ''} onChange={e => set(f.k, e.target.value)} />
                )}
              </label>
            ))}
            {cfg.confirm && (
              <label className="b2b-check">
                <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
                <span>{cfg.confirm}</span>
              </label>
            )}
            {error && <div className="b2b-error">{error}</div>}
            <button className="b2b-primary" onClick={goReview}>{cfg.cta}</button>
            <p className="b2b-foot">{cfg.footnote}</p>
          </>
        ) : (
          <>
            <p className="b2b-modal-sub">Check the details below, then send them to OSIPP on WhatsApp.</p>
            <dl className="b2b-review">
              {filled.map(f => (<div key={f.k}><dt>{f.label}</dt><dd>{form[f.k]}</dd></div>))}
            </dl>
            <button className="b2b-primary b2b-wa" onClick={send}>Send on WhatsApp</button>
            <button className="b2b-link" onClick={() => setReview(false)}>Edit details</button>
            <p className="b2b-foot">Nothing is sent until you press Send in WhatsApp. Prefer to text? Send the same details to {PHONE_DISPLAY}.</p>
          </>
        )}
      </div>
    </div>
  );
}

export default function BarsRestaurants() {
  const [modal, setModal] = useState(null);

  useSeo({
    title: 'Bar & Restaurant Alcohol Pickup and Delivery | OSIPP',
    description: 'Restaurant and bar alcohol delivery in the GTA: LCBO order pickup and delivery, or we shop for you. Simple pricing by case count. Text or WhatsApp us.',
    path: '/bars-restaurants',
    jsonLd: graph(
      { '@type': 'Service', name: 'Order pickup and delivery for bars and restaurants', serviceType: 'Commercial delivery',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: ['Mississauga', 'Oakville', 'Milton', 'Etobicoke', 'Brampton'].map(name => ({ '@type': 'City', name })),
        url: `${SITE_URL}/bars-restaurants` },
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Bars & Restaurants', path: '/bars-restaurants' }]),
      faqLd(ALL_FAQS.map(([q, a]) => ({ q, a }))),
    ),
  });

  const waStart = WA('Hi OSIPP, I would like to place an order for my restaurant.\n\nRestaurant name:\nDelivery address:\nOrder details:\nPreferred time:');

  return (
    <div className="b2b">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="b2b-eyebrow">For Bars &amp; Restaurants</div>
        <h1 className="b2b-h1">Your stock.<br />We handle the rest.</h1>
        <p className="b2b-lead">Keep your team at the restaurant. Choose pickup for a prepaid order, or ask us to shop from your list and deliver to your door.</p>
        <div className="b2b-pill">Last-minute request? No rush surcharge.</div>
        <p className="b2b-lead">Serving {B2B_CITIES}.</p>

        <h2 className="b2b-h2">How can we help?</h2>
        <p className="b2b-muted">Choose a service to get started.</p>
        <div className="b2b-cards">
          <button className="b2b-card" onClick={() => setModal('pickup')}>
            <h3>Order Pickup</h3>
            <p>Already ordered? We collect your prepaid order and deliver it to your restaurant.</p>
            <span>Request a pickup</span>
          </button>
          <button className="b2b-card" onClick={() => setModal('shop')}>
            <h3>We Shop for You</h3>
            <p>Send us your list. We arrange the shopping and delivery for your restaurant.</p>
            <span>Send your shopping list</span>
          </button>
        </div>
        <p className="b2b-small">We confirm pricing and availability before accepting your request.</p>

        <div className="b2b-box">
          <h2 className="b2b-h3">Just text or WhatsApp all the details to get started.</h2>
          <p className="b2b-muted">Send your restaurant name, delivery address, order details and preferred time to <a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>.</p>
          <div className="b2b-btns">
            <a href={SMS} className="b2b-btn b2b-btn-gold">Text Us</a>
            <a href={waStart} target="_blank" rel="noopener noreferrer" className="b2b-btn b2b-btn-green">WhatsApp Us</a>
          </div>
          <a href={`tel:+${PHONE}`} className="b2b-call">or call {PHONE_DISPLAY}</a>
        </div>

        <h2 className="b2b-h2">Restaurant alcohol delivery in the GTA</h2>
        <p className="b2b-lead">OSIPP offers bar and restaurant alcohol delivery across {B2B_CITIES}. Our LCBO order pickup and delivery service collects the order you have already paid for and brings it to your restaurant. Our restaurant liquor pickup service can also shop from your list for you.</p>
        <h3 className="b2b-h3">How restaurants and bars can order</h3>
        <ol className="b2b-lead" style={{ paddingLeft: 20 }}>
          <li>Text, WhatsApp or call us with your restaurant name, address and order details.</li>
          <li>Tell us if your order is prepaid for pickup, or send your shopping list.</li>
          <li>We confirm the price and time, then deliver to your door.</li>
        </ol>
        <div className="b2b-btns">
          <a href={waStart} target="_blank" rel="noopener noreferrer" className="b2b-btn b2b-btn-green">Contact Us</a>
        </div>
        <p className="b2b-small">OSIPP is an independent pickup and delivery service and is not part of LCBO or The Beer Store.</p>

        <hr className="b2b-hr" />
        <div className="b2b-eyebrow">Pickup &amp; Shopping</div>
        <h2 className="b2b-h2" style={{ fontSize: 'clamp(24px,3vw,30px)' }}>Simple pricing by case count</h2>
        <p className="b2b-lead">Choose pickup for your prepaid order, or add our shopping service. All prices are in CAD.</p>
        <h3 className="b2b-h3">The price you see is the price you pay.</h3>
        <div className="b2b-table-wrap">
          <table className="b2b-table">
            <thead><tr><th>Order size</th><th>Prepaid pickup and delivery</th><th>Shopping fee</th><th>Total service fee: shopping + delivery</th></tr></thead>
            <tbody>{PRICING.map(r => (
              <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td className="b2b-total">{r[3]}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <div className="b2b-note">Choosing prepaid pickup &amp; delivery? Pay only the amount in that column. The shopping fee applies only if we shop for you.</div>
        <p className="b2b-small">All service prices are final and include any applicable taxes. Alcohol and other product costs are separate.</p>
        <p className="b2b-small">Total service fee: shopping + delivery includes the pickup charge and shopping fee.</p>
        <p className="b2b-small">More than 20 cases? <a href={WA('Hi OSIPP, I need a quote for an order of more than 20 cases for my restaurant.')} target="_blank" rel="noopener noreferrer">Contact us for a quote</a>.</p>

        <h3 className="b2b-h3" style={{ marginTop: 28 }}>What counts as one case?</h3>
        <div className="b2b-table-wrap">
          <table className="b2b-table">
            <thead><tr><th>Product</th><th>One case</th></tr></thead>
            <tbody>{CASE_SIZES.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
          </table>
        </div>

        <hr className="b2b-hr" />
        <div className="b2b-eyebrow">FAQ</div>
        <h2 className="b2b-h2" style={{ fontSize: 'clamp(24px,3vw,30px)' }}>Frequently asked questions</h2>
        {FAQ_GROUPS.map(g => (
          <div key={g.title} className="b2b-faq-group">
            <h3 className="b2b-faq-title">{g.title}</h3>
            {g.items.map(([q, a, kind]) => (
              <details key={q} className="b2b-faq">
                <summary>{q}</summary>
                {kind === 'cost' ? (
                  <div>
                    <div className="b2b-table-wrap" style={{ margin: '8px 0' }}>
                      <table className="b2b-table">
                        <thead><tr><th>Order size</th><th>Prepaid pickup &amp; delivery</th><th>Shopping &amp; delivery</th></tr></thead>
                        <tbody>{PRICING.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[3]}</td></tr>)}</tbody>
                      </table>
                    </div>
                    <p>All prices are in CAD. Service prices include any applicable taxes. <strong>Alcohol and other product costs are separate.</strong></p>
                  </div>
                ) : <p>{a}</p>}
              </details>
            ))}
          </div>
        ))}

        <p className="b2b-small" style={{ textAlign: 'center', marginTop: 32 }}>OSIPP Delivery · {B2B_CITIES}</p>
      </div>
      {modal && <RequestModal type={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
