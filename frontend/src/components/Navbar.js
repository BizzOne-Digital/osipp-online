import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CartIcon, WhatsAppIcon, MenuIcon, CloseIcon, SearchIcon } from './Icons';

const UserIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

export default function Navbar({ onCartOpen }) {
  const { itemCount } = useCart();
  const { isAuth, user, logout, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // The mobile menu/search dropdowns are positioned relative to the sticky navbar, so if
  // left open while the page scrolls they stay pinned on screen overlapping content below.
  // Close them as soon as the user scrolls instead.
  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;
    const onScroll = () => { setMobileOpen(false); setSearchOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, searchOpen]);

  const links = [{ to:'/',label:'Home' },{ to:'/products',label:'Alcohol' },{ to:'/products?sale=true',label:'🔥 Sale' },{ to:'/grocery',label:'Grocery' },{ to:'/products?cat=Convenience',label:'Convenience' },{ to:'/gifts',label:'Gifts' },{ to:'/parties-events',label:'Parties & Events' },{ to:'/bars-restaurants',label:'Bars & Restaurants' },{ to:'/blog',label:'Blog' },{ to:'/tracking',label:'Track Order' }];

  const runSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false); setMobileOpen(false);
  };

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <img src="/images/logo.png" alt="OSIPP Delivery logo" style={{height:46,width:'auto',objectFit:'contain'}}/>
          <span className="nav-logo-text">OSIPP <span>Delivery</span></span>
        </Link>
        <div className="nav-links">{links.map(l=><Link key={l.to} to={l.to} className={`nav-link${pathname===l.to?' active':''}`}>{l.label}</Link>)}</div>
        <div className="nav-actions">
          <div className="nav-search-wrap" style={{position:'relative'}}>
            <button className="btn-icon" onClick={()=>setSearchOpen(!searchOpen)}><SearchIcon/></button>
            {searchOpen && (
              <form onSubmit={runSearch} style={{position:'absolute',right:0,top:'110%',background:'white',border:'1.5px solid var(--gray-lt)',borderRadius:10,padding:8,zIndex:50,boxShadow:'0 8px 24px rgba(0,0,0,.12)',display:'flex',gap:6,animation:'fadeUp .15s ease',width:'min(260px, calc(100vw - 32px))',maxWidth:'calc(100vw - 32px)',boxSizing:'border-box'}}>
                <input autoFocus value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder="Search products..." style={{flex:1,minWidth:0,padding:'8px 10px',border:'1.5px solid var(--gray-lt)',borderRadius:6,fontSize:16,outline:'none'}}/>
                <button type="submit" style={{flexShrink:0,padding:'8px 14px',background:'var(--black)',color:'white',border:'none',borderRadius:6,fontSize:12,fontWeight:600,cursor:'pointer'}}>Go</button>
              </form>
            )}
          </div>
          <button className="btn-icon" onClick={onCartOpen}><CartIcon/>{itemCount>0 && <span className="cart-badge">{itemCount}</span>}</button>
          <button className="btn-wa nav-wa-btn" onClick={()=>window.open('https://wa.me/19054622160','_blank')}><WhatsAppIcon/><span>WhatsApp</span></button>

          {isAuth ? (
            <div className="nav-user-wrap" style={{position:'relative'}}>
              <button className="btn-icon" onClick={()=>setUserMenu(!userMenu)} style={{fontSize:11,fontWeight:700}}><UserIcon/></button>
              {userMenu && (
                <div style={{position:'absolute',right:0,top:'110%',background:'white',border:'1.5px solid var(--gray-lt)',borderRadius:10,padding:8,minWidth:180,zIndex:50,boxShadow:'0 8px 24px rgba(0,0,0,.12)',animation:'fadeUp .15s ease'}}>
                  <div style={{padding:'8px 12px',fontSize:12,color:'var(--gray)',borderBottom:'1px solid var(--gray-lt)',marginBottom:4}}>{user?.name}</div>
                  <Link to="/account" onClick={()=>setUserMenu(false)} style={{display:'block',padding:'8px 12px',fontSize:13,fontWeight:500,borderRadius:6,color:'var(--black)'}} onMouseOver={e=>e.target.style.background='var(--cream)'} onMouseOut={e=>e.target.style.background='transparent'}>My Account</Link>
                  <Link to="/wishlist" onClick={()=>setUserMenu(false)} style={{display:'block',padding:'8px 12px',fontSize:13,fontWeight:500,borderRadius:6,color:'var(--black)'}} onMouseOver={e=>e.target.style.background='var(--cream)'} onMouseOut={e=>e.target.style.background='transparent'}>Wishlist</Link>
                  {isAdmin && <Link to="/admin" onClick={()=>setUserMenu(false)} style={{display:'block',padding:'8px 12px',fontSize:13,fontWeight:500,borderRadius:6,color:'var(--gold-dk)'}} onMouseOver={e=>e.target.style.background='var(--cream)'} onMouseOut={e=>e.target.style.background='transparent'}>Admin Panel</Link>}
                  <button onClick={()=>{logout();setUserMenu(false);}} style={{display:'block',width:'100%',textAlign:'left',padding:'8px 12px',fontSize:13,fontWeight:500,border:'none',background:'none',cursor:'pointer',borderRadius:6,color:'var(--red)'}} onMouseOver={e=>e.target.style.background='#FFF0F0'} onMouseOut={e=>e.target.style.background='transparent'}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-icon nav-user-wrap" style={{fontSize:11,fontWeight:700}}><UserIcon/></Link>
          )}

          <button className="btn-icon mobile-menu-btn" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<CloseIcon/>:<MenuIcon/>}</button>
        </div>
      </div>
      {mobileOpen && (
        <div style={{position:'absolute',top:68,left:0,right:0,background:'white',borderBottom:'1.5px solid var(--gray-lt)',padding:'12px 24px',zIndex:99,animation:'fadeUp .2s ease'}}>
          <form onSubmit={runSearch} style={{display:'flex',gap:6,padding:'8px 0 16px'}}>
            <input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder="Search products..." style={{flex:1,padding:'10px 12px',border:'1.5px solid var(--gray-lt)',borderRadius:6,fontSize:16,outline:'none'}}/>
            <button type="submit" style={{padding:'10px 16px',background:'var(--black)',color:'white',border:'none',borderRadius:6,fontSize:12,fontWeight:600,cursor:'pointer'}}>Go</button>
          </form>
          {links.map(l=><Link key={l.to} to={l.to} className={`nav-link${pathname===l.to?' active':''}`} style={{display:'block',padding:'12px 0'}} onClick={()=>setMobileOpen(false)}>{l.label}</Link>)}
          {isAuth ? <>
            <Link to="/account" style={{display:'block',padding:'12px 0'}} className="nav-link" onClick={()=>setMobileOpen(false)}>My Account</Link>
            <Link to="/wishlist" style={{display:'block',padding:'12px 0'}} className="nav-link" onClick={()=>setMobileOpen(false)}>Wishlist</Link>
            {isAdmin && <Link to="/admin" style={{display:'block',padding:'12px 0'}} className="nav-link" onClick={()=>setMobileOpen(false)}>Admin Panel</Link>}
            <button onClick={()=>{logout();setMobileOpen(false);}} style={{display:'block',width:'100%',textAlign:'left',padding:'12px 0',border:'none',background:'none',cursor:'pointer',fontSize:14,fontWeight:500,color:'var(--red)'}}>Logout</button>
          </> : <Link to="/login" style={{display:'block',padding:'12px 0'}} className="nav-link" onClick={()=>setMobileOpen(false)}>Sign In</Link>}
          <button className="btn-wa nav-wa-full" style={{width:'100%',justifyContent:'center',marginTop:8}} onClick={()=>{window.open('https://wa.me/19054622160','_blank');setMobileOpen(false);}}><WhatsAppIcon/><span>Chat on WhatsApp</span></button>
        </div>
      )}
    </nav>
  );
}
