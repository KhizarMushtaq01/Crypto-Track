import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Zap, ArrowLeft, Mail, Lock, User, CheckCircle, AlertCircle } from 'lucide-react';
import { FaApple, FaFacebook } from 'react-icons/fa';
import { RiTwitterXLine } from 'react-icons/ri';
import useAuthStore from '../store/authStore';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

function InputField({ label, type='text', icon:Icon, value, onChange, placeholder, error, right }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <div style={{ position:'relative' }}>
        {Icon && <Icon size={15} style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'var(--text-3)', pointerEvents:'none' }}/>}
        <input type={type} value={value} onChange={onChange} placeholder={placeholder}
          className={`input${error?' error':''}`}
          style={{ ...(Icon ? { paddingLeft:40 } : {}), ...(right ? { paddingRight:44 } : {}) }} />
        {right && <div style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)' }}>{right}</div>}
      </div>
      {error && <p className="form-error"><AlertCircle size={11}/>{error}</p>}
    </div>
  );
}

function OAuthBtn({ provider, label, icon: Icon, onClick, iconColor, customIcon }) {
  return (
    <button onClick={onClick} type="button"
      className="btn btn-ghost" style={{ width:'100%', justifyContent:'center', fontSize:13.5, gap: 8 }}>
      {customIcon ? customIcon : <Icon size={18} color={iconColor} />}
      {label}
    </button>
  );
}

function OAuthSmallBtn({ provider, label, icon: Icon, onClick, iconColor, customIcon }) {
  return (
    <button onClick={onClick} type="button"
      className="btn btn-ghost" style={{ justifyContent:'center', fontSize:12, padding:'9px 10px', flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
      {customIcon ? customIcon : <Icon size={16} color={iconColor} />}
      <span>{label}</span>
    </button>
  );
}

export default function AuthPage() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get('tab')==='register' ? 'register' : 'login');
  const [mode, setMode] = useState('main'); // main | forgot | verify-sent
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', password:'', confirm:'' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login, register } = useAuthStore();
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (tab==='register') {
      if (!form.firstName.trim()) e.firstName='Required';
      if (!form.lastName.trim())  e.lastName='Required';
      if (form.password !== form.confirm) e.confirm='Passwords do not match';
      if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) e.password='Need uppercase, lowercase & number';
    }
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email='Valid email required';
    if (!form.password || form.password.length < 8) e.password = e.password || 'Min 8 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    if (tab === 'login') {
      const r = await login(form.email, form.password);
      if (r.success) { toast.success('Welcome back!'); navigate('/dashboard'); }
      else toast.error(r.error);
    } else {
      const r = await register({ firstName:form.firstName, lastName:form.lastName, email:form.email, password:form.password });
      if (r.success) setMode('verify-sent');
      else toast.error(r.error);
    }
    setLoading(false);
  };

  const handleForgot = async e => {
    e.preventDefault();
    if (!form.email) return toast.error('Enter your email');
    setLoading(true);
    try { await authAPI.forgotPassword(form.email); toast.success('Reset email sent if account exists'); setMode('main'); }
    catch (_) { toast.error('Failed — try again'); }
    setLoading(false);
  };

  // Custom Google logo with official colors
  const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  // Official X (Twitter) logo
  const XIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-primary)',
      padding: '20px'
    }}>
      {/* Left panel — branding (desktop only) */}
      <div style={{ 
        flex: 1, 
        background: 'linear-gradient(135deg,rgba(0,212,255,0.08) 0%,rgba(123,47,247,0.08) 100%)', 
        borderRight: '1px solid var(--border)', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: 48,
        height: '100vh',
        position: 'sticky',
        top: 0
      }}
      className="auth-left">
        <div style={{ maxWidth: 380 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:40 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Zap size={22} color="#fff" fill="#fff"/>
            </div>
            <span style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:22, background:'var(--grad-main)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>CryptoTrack</span>
          </div>
          <h2 style={{ fontSize:'2rem', fontWeight:800, marginBottom:16, lineHeight:1.25 }}>
            Your markets.<br/>All in one place.
          </h2>
          <p style={{ color:'var(--text-2)', lineHeight:1.8, marginBottom:32 }}>
            Real-time crypto & stock prices, smart alerts, portfolio analytics, and market news — built for serious investors.
          </p>
          {['Real-time WebSocket price updates','Custom price alerts via email','Multi-portfolio P&L tracking','25,000+ cryptocurrencies','Major US stock coverage'].map(f => (
            <div key={f} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12, fontSize:14, color:'var(--text-2)' }}>
              <CheckCircle size={15} color="var(--green)" style={{ flexShrink:0 }}/>{f}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form - Centered */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '40px 32px',
        minHeight: '100vh'
      }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <Link to="/" style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: 6, 
            fontSize: 13.5, 
            color: 'var(--text-3)', 
            marginBottom: 32, 
            textDecoration: 'none' 
          }}
          onMouseEnter={e=>e.currentTarget.style.color='var(--text-1)'}
          onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}>
            <ArrowLeft size={15}/> Back to home
          </Link>

          <AnimatePresence mode="wait">

            {mode === 'verify-sent' && (
              <motion.div key="verify" initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} style={{ textAlign:'center', padding:'16px 0' }}>
                <div style={{ width:64, height:64, borderRadius:'50%', background:'rgba(0,255,136,0.1)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
                  <CheckCircle size={32} color="var(--green)"/>
                </div>
                <h2 style={{ fontSize:'1.4rem', fontWeight:800, marginBottom:10 }}>Check Your Email</h2>
                <p style={{ color:'var(--text-2)', fontSize:14.5, lineHeight:1.75, marginBottom:24 }}>
                  We sent a verification link to <strong style={{ color:'var(--text-1)' }}>{form.email}</strong>.<br/>
                  Click the link to activate your account.
                </p>
                <button onClick={() => setMode('main')} className="btn btn-ghost btn-sm">Back to sign in</button>
              </motion.div>
            )}

            {mode === 'forgot' && (
              <motion.div key="forgot" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}>
                <h2 style={{ fontSize:'1.4rem', fontWeight:800, marginBottom:6 }}>Reset Password</h2>
                <p style={{ color:'var(--text-2)', fontSize:14, marginBottom:24 }}>Enter your email and we'll send a reset link.</p>
                <form onSubmit={handleForgot} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  <InputField label="Email address" type="email" icon={Mail} value={form.email} onChange={set('email')} placeholder="you@example.com" error={errors.email}/>
                  <button type="submit" disabled={loading} className="btn btn-primary" style={{ width:'100%', justifyContent:'center' }}>
                    {loading ? 'Sending…' : 'Send Reset Link'}
                  </button>
                  <button type="button" onClick={() => setMode('main')} className="btn btn-ghost" style={{ width:'100%', justifyContent:'center' }}>Back to sign in</button>
                </form>
              </motion.div>
            )}

            {mode === 'main' && (
              <motion.div key="main" initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }}>
                <h2 style={{ fontSize:'1.4rem', fontWeight:800, marginBottom:4 }}>
                  {tab === 'login' ? 'Welcome back' : 'Create account'}
                </h2>
                <p style={{ color:'var(--text-2)', fontSize:14, marginBottom:24 }}>
                  {tab === 'login' ? 'Sign in to your CryptoTrack account.' : 'Join 500,000+ traders today. It\'s free.'}
                </p>

                {/* Tabs */}
                <div style={{ display:'flex', gap:0, marginBottom:24, background:'rgba(255,255,255,0.04)', borderRadius:12, padding:4 }}>
                  {['login','register'].map(t => (
                    <button key={t} type="button" onClick={() => { setTab(t); setErrors({}); }}
                      style={{ flex:1, padding:'9px 0', borderRadius:9, fontSize:13.5, fontWeight:600, border:'none', cursor:'pointer', transition:'all .2s',
                        background: tab===t ? 'var(--grad-main)' : 'none',
                        color: tab===t ? '#fff' : 'var(--text-2)' }}>
                      {t === 'login' ? 'Sign In' : 'Sign Up'}
                    </button>
                  ))}
                </div>

                {/* OAuth Buttons */}
                <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:20 }}>
                  <OAuthBtn 
                    provider="google" 
                    label="Continue with Google" 
                    customIcon={<GoogleIcon />}
                    onClick={() => window.location.href='/api/auth/google'}
                  />
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
                    <OAuthSmallBtn 
                      provider="apple" 
                      label="Apple" 
                      icon={FaApple}
                      onClick={() => window.location.href='/api/auth/apple'} 
                    />
                    <OAuthSmallBtn 
                      provider="twitter" 
                      label="X" 
                      customIcon={<XIcon />}
                      onClick={() => window.location.href='/api/auth/twitter'} 
                    />
                    <OAuthSmallBtn 
                      provider="facebook" 
                      label="Facebook" 
                      icon={FaFacebook}
                      iconColor="#4267B2"
                      onClick={() => window.location.href='/api/auth/facebook'} 
                    />
                  </div>
                </div>

                <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
                  <div style={{ flex:1, height:1, background:'var(--border)' }}/>
                  <span style={{ fontSize:12.5, color:'var(--text-3)', whiteSpace:'nowrap' }}>or with email</span>
                  <div style={{ flex:1, height:1, background:'var(--border)' }}/>
                </div>

                <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  <AnimatePresence>
                    {tab === 'register' && (
                      <motion.div key="name-fields" initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} style={{ overflow:'hidden' }}>
                        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
                          <InputField placeholder="First name" icon={User} value={form.firstName} onChange={set('firstName')} error={errors.firstName}/>
                          <InputField placeholder="Last name" value={form.lastName} onChange={set('lastName')} error={errors.lastName}/>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <InputField label="Email address" type="email" icon={Mail} placeholder="you@example.com"
                    value={form.email} onChange={set('email')} error={errors.email}/>

                  <InputField label="Password" type={showPw?'text':'password'} icon={Lock}
                    placeholder={tab==='register' ? 'Min 8 chars, uppercase & number' : '••••••••'}
                    value={form.password} onChange={set('password')} error={errors.password}
                    right={<button type="button" onClick={()=>setShowPw(p=>!p)} style={{ background:'none', border:'none', color:'var(--text-3)', cursor:'pointer', padding:4 }}>
                      {showPw ? <EyeOff size={15}/> : <Eye size={15}/>}
                    </button>}/>

                  <AnimatePresence>
                    {tab === 'register' && (
                      <motion.div key="confirm" initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} style={{ overflow:'hidden' }}>
                        <InputField label="Confirm password" type="password" icon={Lock} placeholder="Repeat password"
                          value={form.confirm} onChange={set('confirm')} error={errors.confirm}/>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {tab === 'login' && (
                    <div style={{ textAlign:'right', marginTop:-6 }}>
                      <button type="button" onClick={() => setMode('forgot')}
                        style={{ fontSize:13, color:'var(--cyan)', background:'none', border:'none', cursor:'pointer', fontFamily:'inherit' }}>
                        Forgot password?
                      </button>
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="btn btn-primary" style={{ width:'100%', justifyContent:'center', marginTop:4, padding:'13px 24px', fontSize:15 }}>
                    {loading
                      ? <div style={{ width:18,height:18,border:'2.5px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite' }}/>
                      : tab==='login' ? 'Sign In' : 'Create Account'
                    }
                  </button>

                  {tab === 'register' && (
                    <p style={{ fontSize:12.5, color:'var(--text-3)', textAlign:'center', lineHeight:1.7 }}>
                      By signing up you agree to our{' '}
                      <Link to="/terms" style={{ color:'var(--cyan)' }}>Terms</Link> and{' '}
                      <Link to="/privacy" style={{ color:'var(--cyan)' }}>Privacy Policy</Link>.
                    </p>
                  )}
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        
        /* Responsive styles */
        @media (max-width: 968px) {
          .auth-left {
            display: none !important;
          }
        }
        
        @media (max-width: 640px) {
          .btn-ghost {
            font-size: 11px !important;
          }
          
          button {
            padding: 10px 16px !important;
          }
        }
        
        @media (max-width: 480px) {
          .btn-ghost {
            font-size: 10px !important;
          }
          
          button {
            padding: 8px 12px !important;
          }
          
          .form-group {
            margin-bottom: 12px;
          }
        }
      `}</style>
    </div>
  );
}