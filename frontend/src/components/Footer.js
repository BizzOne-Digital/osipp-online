import { Link } from 'react-router-dom';
import { InstagramIcon, WhatsAppIcon, PhoneIcon } from './Icons';
import { footerSeoLinks } from '../data/seoPages';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img src="/images/logo.png" alt="OSIPP Delivery logo" style={{ height: 56, width: 'auto', objectFit: 'contain', marginBottom: 14 }} />
            <div className="footer-desc">Alcohol delivery service in Mississauga, Oakville &amp; Milton. Delivery starts at $4.99 — processing and handling charges apply at checkout. Delivery in about 1 hour. 19+ ID required.</div>
            <div className="footer-socials">
              <button className="social-btn" onClick={() => window.open('https://www.instagram.com/osipp_delivery', '_blank')}><InstagramIcon /></button>
              <button className="social-btn" onClick={() => window.open('https://wa.me/19054622160', '_blank')}><WhatsAppIcon /></button>
              <a href="tel:+19054622160" className="social-btn" aria-label="Call OSIPP Delivery"><PhoneIcon /></a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">Shop</div>
            <Link to="/products?cat=Beer" className="footer-link">Beer</Link>
            <Link to="/products?cat=Whisky" className="footer-link">Spirits</Link>
            <Link to="/products?cat=Wine" className="footer-link">Wine</Link>
            <Link to="/products?cat=Convenience" className="footer-link">Convenience</Link>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
            <Link to="/tracking" className="footer-link">Track Order</Link>
            <Link to="/grocery-terms" className="footer-link">Delivery Terms &amp; Policy</Link>
          </div>
          <div>
            <div className="footer-col-title">Contact</div>
            <a href="tel:+19054622160" className="footer-link">905-462-2160</a>
            <div className="footer-link">info741@osipp.ca</div>
            <div className="footer-link">Mississauga, Oakville &amp; Milton, ON</div>
            <button className="btn-wa" style={{ fontSize: 12, padding: '8px 14px', marginTop: 16 }}
              onClick={() => window.open('https://wa.me/19054622160', '_blank')}>
              <WhatsAppIcon size={14} /> Chat on WhatsApp
            </button>
          </div>
        </div>
        <nav className="footer-seo" aria-label="Delivery services">
          {footerSeoLinks.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </nav>
        <div className="footer-bottom">
          <div className="footer-copy">&copy; 2026 OSIPP Delivery. 19+ Only. Drink Responsibly.</div>
          <div className="footer-legal">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
