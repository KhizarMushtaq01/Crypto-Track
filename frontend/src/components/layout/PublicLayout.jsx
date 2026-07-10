import { Link, useLocation } from 'react-router-dom';
import { Zap, Menu, X, Activity, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

const footerLinks = {
  Product:  [['Features', '/features'], ['Pricing', '/pricing'], ['About', '/about'], ['Contact', '/contact']],
  Legal:    [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Cookie Policy', '/cookies'], ['Disclaimer', '/disclaimer']],
  Support:  [['Help Center', '/contact'], ['Documentation', '/docs'], ['Status', '/status'], ['Community', '/community']],
};

export default function PublicLayout({ children, fullWidth = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [loc.pathname]);

  const navLinks = [
    { href: '/features', label: 'Features' },
    { href: '/about', label: 'About' },
    { href: '/status', label: 'Status', icon: Activity },
    { href: '/community', label: 'Community', icon: Users },
    { href: '/contact', label: 'Contact' },
  ];

  // Helper to check if link is active
  const isActive = (href) => {
    if (href === '/features') return loc.pathname === '/' && loc.hash === '#features';
    if (href.includes('#')) return loc.pathname === '/' && loc.hash === href.split('#')[1];
    return loc.pathname === href;
  };

  return (
    <div className="public-page">
      {/* ── Navbar ── */}
      <nav className={`public-nav ${scrolled ? 'scrolled' : ''}`} style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 1400,
          margin: '0 auto',
          padding: '16px 24px',
          width: '100%'
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ 
              width: 34, 
              height: 34, 
              borderRadius: 10, 
              background: 'var(--grad-main)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              flexShrink: 0 
            }}>
              <Zap size={17} color="#fff" fill="#fff" />
            </div>
            <span style={{ 
              fontFamily: 'Syne, sans-serif', 
              fontWeight: 800, 
              fontSize: 'clamp(16px, 4vw, 18px)', 
              background: 'var(--grad-main)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent', 
              backgroundClip: 'text' 
            }}>
              CryptoTrack
            </span>
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hide-mobile">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link 
                key={href} 
                to={href} 
                style={{ 
                  fontSize: 14, 
                  fontWeight: 500, 
                  color: isActive(href) ? 'var(--cyan)' : 'var(--text-2)', 
                  transition: 'color .2s', 
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5
                }}
                onMouseEnter={e => e.target.style.color = 'var(--text-1)'}
                onMouseLeave={e => e.target.style.color = isActive(href) ? 'var(--cyan)' : 'var(--text-2)'}>
                {Icon && <Icon size={14} />}
                {label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/auth" className="btn btn-ghost btn-sm hide-mobile" style={{ whiteSpace: 'nowrap' }}>Sign In</Link>
            <Link to="/auth?tab=register" className="btn btn-primary btn-sm" style={{ whiteSpace: 'nowrap' }}>Get Started</Link>
            <button 
              className="btn btn-ghost btn-icon show-mobile" 
              onClick={() => setMenuOpen(v => !v)} 
              aria-label="Menu"
              style={{
                background: menuOpen ? 'rgba(0,212,255,0.1)' : 'transparent',
                border: '1px solid var(--border)'
              }}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{ 
          position: 'fixed', 
          top: 70, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'rgba(8,12,20,0.98)', 
          backdropFilter: 'blur(20px)', 
          zIndex: 999, 
          padding: '24px 20px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 8,
          overflowY: 'auto',
          animation: 'slideDown 0.3s ease'
        }}>
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link 
              key={href} 
              to={href} 
              onClick={() => setMenuOpen(false)}
              style={{ 
                padding: '14px 16px', 
                borderRadius: 12, 
                color: isActive(href) ? 'var(--cyan)' : 'var(--text-1)', 
                fontSize: 16, 
                fontWeight: 600, 
                textDecoration: 'none', 
                background: isActive(href) ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.04)', 
                border: `1px solid ${isActive(href) ? 'rgba(0,212,255,0.3)' : 'var(--border)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
              {Icon && <Icon size={18} />}
              {label}
            </Link>
          ))}
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Link 
              to="/auth" 
              onClick={() => setMenuOpen(false)} 
              className="btn btn-secondary" 
              style={{ textAlign: 'center' }}
            >
              Sign In
            </Link>
            <Link 
              to="/auth?tab=register" 
              onClick={() => setMenuOpen(false)} 
              className="btn btn-primary" 
              style={{ textAlign: 'center' }}
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}

      {/* ── Page content ── */}
      <main style={{ 
        minHeight: 'calc(100vh - 200px)',
        width: fullWidth ? '100%' : 'auto'
      }}>
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="public-footer" style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        padding: '48px 0 24px',
        marginTop: 'auto'
      }}>
        <div className="container" style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: 40, 
            marginBottom: 40 
          }}>
            {/* Brand Column */}
            <div>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, textDecoration: 'none' }}>
                <div style={{ 
                  width: 32, 
                  height: 32, 
                  borderRadius: 9, 
                  background: 'var(--grad-main)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <Zap size={15} color="#fff" fill="#fff" />
                </div>
                <span style={{ 
                  fontFamily: 'Syne, sans-serif', 
                  fontWeight: 800, 
                  fontSize: 17, 
                  background: 'var(--grad-main)', 
                  WebkitBackgroundClip: 'text', 
                  WebkitTextFillColor: 'transparent', 
                  backgroundClip: 'text' 
                }}>
                  CryptoTrack
                </span>
              </Link>
              <p style={{ fontSize: 13.5, color: 'var(--text-3)', lineHeight: 1.75, maxWidth: 260 }}>
                The most powerful real-time crypto & stock tracker for serious investors.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                <a href="#" style={{ color: 'var(--text-3)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--cyan)'} onMouseLeave={e => e.target.style.color = 'var(--text-3)'}>Twitter</a>
                <a href="#" style={{ color: 'var(--text-3)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--cyan)'} onMouseLeave={e => e.target.style.color = 'var(--text-3)'}>Discord</a>
                <a href="#" style={{ color: 'var(--text-3)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--cyan)'} onMouseLeave={e => e.target.style.color = 'var(--text-3)'}>GitHub</a>
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p style={{ 
                  fontSize: 11, 
                  fontWeight: 700, 
                  letterSpacing: '0.09em', 
                  textTransform: 'uppercase', 
                  color: 'var(--text-3)', 
                  marginBottom: 14 
                }}>
                  {title}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {links.map(([label, href]) => (
                    <Link 
                      key={href} 
                      to={href} 
                      style={{ 
                        fontSize: 13.5, 
                        color: 'var(--text-2)', 
                        textDecoration: 'none', 
                        transition: 'color .2s',
                        display: 'inline-block'
                      }}
                      onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-2)'}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ 
            borderTop: '1px solid var(--border)', 
            paddingTop: 24, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            flexWrap: 'wrap', 
            gap: 12 
          }}>
            <p style={{ fontSize: 13, color: 'var(--text-3)' }}>
              © {new Date().getFullYear()} CryptoTrack. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies'], ['Status', '/status']].map(([l, h]) => (
                <Link 
                  key={h} 
                  to={h} 
                  style={{ 
                    fontSize: 13, 
                    color: 'var(--text-3)', 
                    textDecoration: 'none',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-3)'}>
                  {l}
                </Link>
              ))}
            </div>
          </div>
          
          <p style={{ 
            fontSize: 11, 
            color: 'var(--text-3)', 
            textAlign: 'center', 
            marginTop: 24,
            opacity: 0.7
          }}>
            ⚠️ Cryptocurrency trading involves substantial risk. All information provided is for educational purposes only and should not be considered financial advice.
          </p>
        </div>
      </footer>

      <style>{`
        /* Responsive Styles */
        .hide-mobile { display: flex; }
        .show-mobile { display: none; }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Navbar scroll effect */
        .public-nav.scrolled {
          background: rgba(8, 12, 20, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
        }
        
        .public-nav {
          background: rgba(8, 12, 20, 0.8);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        
        @media (max-width: 1024px) {
          .public-nav > div {
            padding: 16px 20px !important;
          }
        }
        
        @media (max-width: 768px) {
          .hide-mobile { 
            display: none !important; 
          }
          .show-mobile { 
            display: flex !important; 
          }
          
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          
          .public-nav > div {
            padding: 12px 16px !important;
          }
          
          .btn-sm {
            padding: 8px 16px !important;
            font-size: 13px !important;
          }
        }
        
        @media (max-width: 480px) {
          .public-nav .btn-sm {
            padding: 6px 12px !important;
            font-size: 12px !important;
          }
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Better touch targets on mobile */
        @media (max-width: 768px) {
          .public-nav a,
          .public-nav button {
            min-height: 44px;
          }
        }
      `}</style>
    </div>
  );
}