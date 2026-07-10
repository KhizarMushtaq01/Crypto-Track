import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, TrendingUp, BarChart2, Briefcase, Star,
  Bell, Newspaper, Settings, LogOut, Menu, X, ChevronRight,
  Shield, Zap, User
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { generateAvatar } from '../../utils/format';
import toast from 'react-hot-toast';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/crypto',    label: 'Crypto',    icon: TrendingUp },
  { path: '/stocks',    label: 'Stocks',    icon: BarChart2 },
  { path: '/portfolio', label: 'Portfolio', icon: Briefcase },
  { path: '/watchlist', label: 'Watchlist', icon: Star },
  { path: '/alerts',    label: 'Alerts',    icon: Bell },
  { path: '/news',      label: 'News',      icon: Newspaper },
];

export default function MainLayout({ children }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();
  const { user, logout } = useAuthStore();

  /* close sidebar on route change (mobile) */
  useEffect(() => { setOpen(false); }, [loc.pathname]);

  /* prevent body scroll when sidebar open on mobile */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    nav('/');
  };

  const activeLabel = navItems.find(n => n.path === loc.pathname)?.label ?? 'CryptoTrack';

  return (
    <div className="app-shell">

      {/* ── Overlay (mobile) ── */}
      {open && (
        <div className="sidebar-overlay active" onClick={() => setOpen(false)} />
      )}

      {/* ══ SIDEBAR ══ */}
      <aside className={`app-sidebar${open ? ' open' : ''}`}>

        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{ width:34, height:34, borderRadius:10, background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <Zap size={17} color="#fff" fill="#fff" />
          </div>
          <span style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:18, background:'var(--grad-main)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
            CryptoTrack
          </span>
          {/* close btn on mobile */}
          <button onClick={() => setOpen(false)} className="btn btn-ghost btn-icon" style={{ marginLeft:'auto', padding:6 }}>
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <p style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-3)', padding:'4px 6px 8px' }}>Menu</p>
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path} className={`nav-item${loc.pathname === path ? ' active' : ''}`}>
              <Icon size={17} style={{ flexShrink:0 }} />
              <span>{label}</span>
              {loc.pathname === path && <ChevronRight size={13} style={{ marginLeft:'auto', opacity:0.6 }} />}
            </Link>
          ))}
        </nav>

        {/* Footer links */}
        <div className="sidebar-footer">
          {user?.role === 'admin' && (
            <Link to="/admin" className={`nav-item${loc.pathname.startsWith('/admin') ? ' active' : ''}`}>
              <Shield size={17} style={{ flexShrink:0 }} />
              Admin Panel
            </Link>
          )}
          <Link to="/settings" className={`nav-item${loc.pathname === '/settings' ? ' active' : ''}`}>
            <Settings size={17} style={{ flexShrink:0 }} />
            Settings
          </Link>
          <button onClick={handleLogout} className="nav-item danger" style={{ width:'100%', textAlign:'left' }}>
            <LogOut size={17} style={{ flexShrink:0 }} />
            Sign Out
          </button>
        </div>

        {/* User chip */}
        <Link to="/settings" className="sidebar-user">
          <div style={{ width:36, height:36, borderRadius:'50%', background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, color:'#fff', flexShrink:0 }}>
            {user?.avatar
              ? <img src={user.avatar} alt="" style={{ width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover' }} />
              : generateAvatar(`${user?.firstName} ${user?.lastName}`)
            }
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <p style={{ fontSize:13, fontWeight:600, color:'var(--text-1)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.firstName} {user?.lastName}</p>
            <p style={{ fontSize:11, color:'var(--text-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.email}</p>
          </div>
        </Link>

      </aside>

      {/* ══ MAIN ══ */}
      <div className="app-main">

        {/* Header */}
        <header className="app-header">
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            {/* hamburger – mobile only */}
            <button onClick={() => setOpen(true)} className="btn btn-ghost btn-icon" style={{ display:'none' }}
              id="hamburger-btn">
              <Menu size={20} />
            </button>
            <span style={{ fontSize:15, fontWeight:600, color:'var(--text-2)' }}>{activeLabel}</span>
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            {/* LIVE pill */}
            <div style={{ display:'flex', alignItems:'center', gap:7, padding:'5px 12px', borderRadius:99, background:'rgba(0,255,136,0.08)', border:'1px solid rgba(0,255,136,0.2)', fontSize:12, fontWeight:700, color:'var(--green)' }}>
              <span className="live-dot" />
              LIVE
            </div>

            <Link to="/alerts" className="btn btn-ghost btn-icon" style={{ position:'relative' }}>
              <Bell size={18} />
            </Link>

            <Link to="/settings" className="btn btn-ghost btn-icon">
              <User size={18} />
            </Link>
          </div>
        </header>

        {/* Page body */}
        <main className="app-content">
          {children}
        </main>

      </div>

      {/* Inline style to show hamburger on small screens */}
      <style>{`
        @media (max-width: 1023px) {
          #hamburger-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
