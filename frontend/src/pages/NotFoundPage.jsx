import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Home, LayoutDashboard, ArrowLeft } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function NotFoundPage() {
  const { isAuthenticated } = useAuthStore();
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:24, textAlign:'center' }}>
      {/* Background glow */}
      <div style={{ position:'fixed', inset:0, pointerEvents:'none', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'30%', left:'40%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,212,255,0.08),transparent)', filter:'blur(60px)' }}/>
        <div style={{ position:'absolute', bottom:'20%', right:'30%', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(123,47,247,0.07),transparent)', filter:'blur(60px)' }}/>
      </div>

      <motion.div initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:.6 }}
        style={{ position:'relative', zIndex:1, maxWidth:480, width:'100%' }}>
        {/* Logo */}
        <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:40, textDecoration:'none' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Zap size={17} color="#fff" fill="#fff"/>
          </div>
          <span style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:18, background:'var(--grad-main)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>CryptoTrack</span>
        </Link>

        {/* 404 */}
        <div style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(5rem,20vw,8rem)', fontWeight:900, background:'var(--grad-main)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1, marginBottom:16 }}>
          404
        </div>
        <h1 style={{ fontSize:'1.6rem', fontWeight:700, marginBottom:12 }}>Page Not Found</h1>
        <p style={{ fontSize:15, color:'var(--text-2)', lineHeight:1.75, marginBottom:36 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          <button onClick={() => window.history.back()} className="btn btn-ghost">
            <ArrowLeft size={15}/> Go Back
          </button>
          <Link to="/" className="btn btn-ghost">
            <Home size={15}/> Home
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className="btn btn-primary">
              <LayoutDashboard size={15}/> Dashboard
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}
