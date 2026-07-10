import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Zap, CheckCircle } from 'lucide-react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const nav = useNavigate();
  const [pw, setPw] = useState(''); const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false);

  const handle = async e => {
    e.preventDefault();
    if (pw !== confirm) return toast.error('Passwords do not match');
    if (pw.length < 8) return toast.error('Min 8 characters');
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(pw)) return toast.error('Need uppercase, lowercase & number');
    setLoading(true);
    try { await authAPI.resetPassword(token, pw); setDone(true); setTimeout(() => nav('/auth'), 2000); }
    catch (err) { toast.error(err.response?.data?.error||'Reset failed'); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }} className="card" style={{ padding:40, maxWidth:400, width:'100%' }}>
        <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:9, marginBottom:28, textDecoration:'none' }}>
          <div style={{ width:34,height:34,borderRadius:9,background:'var(--grad-main)',display:'flex',alignItems:'center',justifyContent:'center' }}><Zap size={16} color="#fff" fill="#fff"/></div>
          <span style={{ fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:17,background:'var(--grad-main)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>CryptoTrack</span>
        </Link>
        {done ? (
          <div style={{ textAlign:'center', padding:'8px 0' }}>
            <CheckCircle size={40} color="var(--green)" style={{ margin:'0 auto 14px' }}/>
            <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Password Reset!</h2>
            <p style={{ color:'var(--text-2)', fontSize:14 }}>Redirecting to login…</p>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:6 }}>Set New Password</h2>
            <p style={{ color:'var(--text-2)', fontSize:14, marginBottom:24 }}>Choose a strong password for your account.</p>
            <form onSubmit={handle} style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {[['New Password', pw, setPw],['Confirm Password', confirm, setConfirm]].map(([lbl, val, setVal], i) => (
                <div key={lbl} className="form-group">
                  <label className="form-label">{lbl}</label>
                  <div style={{ position:'relative' }}>
                    <input type={show?'text':'password'} className="input" value={val} onChange={e=>setVal(e.target.value)}
                      placeholder="••••••••" style={{ paddingRight:44 }}/>
                    {i===0 && <button type="button" onClick={()=>setShow(p=>!p)} style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',color:'var(--text-3)',cursor:'pointer',padding:4 }}>
                      {show?<EyeOff size={15}/>:<Eye size={15}/>}
                    </button>}
                  </div>
                </div>
              ))}
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ width:'100%', justifyContent:'center', marginTop:4 }}>
                {loading ? <div style={{ width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite' }}/> : 'Reset Password'}
              </button>
            </form>
          </>
        )}
      </motion.div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
