import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';

export default function NotFound() {
  return (
    <div className="section">
      <Seo title="Page Not Found | OSIPP Delivery" description="This page could not be found." noindex />
      <div className="container" style={{ textAlign: 'center', maxWidth: 560 }}>
        <h1 className="lp-h1">Page not found</h1>
        <p className="lp-intro">Sorry, we could not find that page. It may have moved or no longer exists.</p>
        <div className="lp-ctas" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn-primary">Go to Home</Link>
          <Link to="/products" className="btn-outline">Shop Products</Link>
        </div>
        <nav className="lp-links" aria-label="Popular pages" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link to="/grocery">Grocery</Link>
          <Link to="/gifts">Gifts</Link>
          <Link to="/bars-restaurants">Bars &amp; Restaurants</Link>
          <Link to="/delivery-areas">Delivery Areas</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </div>
  );
}
