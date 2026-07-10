import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader, Zap } from 'lucide-react';
import { authAPI } from '../services/api';
import useAuthStore from '../store/authStore';

export default function VerifyEmailPage() {
  const { token } = useParams();
  const nav = useNavigate();
  const { setTokens, fetchUser } = useAuthStore();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    authAPI.verifyEmail(token)
      .then(async ({ data }) => {
        if (data.accessToken) { setTokens(data.accessToken, data.refreshToken); await fetchUser(); }
        setStatus('success');
        setTimeout(() => nav('/dashboard'), 2200);
      })
      .catch(() => setStatus('error'));
  }, [token]);

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, scale:.92 }} animate={{ opacity:1, scale:1 }}
        className="card" style={{ padding:48, maxWidth:400, width:'100%', textAlign:'center' }}>
        <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:9, marginBottom:36, textDecoration:'none' }}>
          <div style={{ width:36,height:36,borderRadius:10,background:'var(--grad-main)',display:'flex',alignItems:'center',justifyContent:'center' }}><Zap size={17} color="#fff" fill="#fff"/></div>
          <span style={{ fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:18,background:'var(--grad-main)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>CryptoTrack</span>
        </Link>

        {status==='loading' && <>
          <Loader size={44} style={{ margin:'0 auto 16px', color:'var(--cyan)', animation:'spin .8s linear infinite' }}/>
          <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Verifying Email…</h2>
          <p style={{ color:'var(--text-2)', fontSize:14 }}>Please wait a moment.</p>
        </>}
        {status==='success' && <>
          <div style={{ width:60,height:60,borderRadius:'50%',background:'rgba(0,255,136,0.1)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}>
            <CheckCircle size={30} color="var(--green)"/>
          </div>
          <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Email Verified!</h2>
          <p style={{ color:'var(--text-2)', fontSize:14 }}>Your account is active. Redirecting to dashboard…</p>
        </>}
        {status==='error' && <>
          <div style={{ width:60,height:60,borderRadius:'50%',background:'rgba(255,71,87,0.1)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}>
            <XCircle size={30} color="var(--red)"/>
          </div>
          <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Link Invalid or Expired</h2>
          <p style={{ color:'var(--text-2)', fontSize:14, marginBottom:20 }}>This verification link is no longer valid. Request a new one.</p>
          <Link to="/auth" className="btn btn-primary" style={{ display:'inline-flex', justifyContent:'center', width:'100%' }}>Back to Login</Link>
        </>}
      </motion.div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
