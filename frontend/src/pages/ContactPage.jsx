import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { contactAPI } from '../services/api';
import toast from 'react-hot-toast';

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-50px' }} transition={{ duration:.6, delay }}>
    {children}
  </motion.div>
);

const contactInfo = [
  { icon: Mail,         title: 'Email Support',  value: 'support@cryptotrack.com', sub: 'Response within 24h',   color:'var(--cyan)' },
  { icon: MessageSquare,title: 'Live Chat',       value: 'In-app chat',             sub: '9am – 6pm UTC weekdays', color:'var(--purple)' },
  { icon: Clock,        title: 'Response Time',  value: '< 24 hours',              sub: 'Mon – Fri',             color:'var(--green)' },
];

const categories = ['general','bug','feature','billing','security','other'];
const faqs = [
  ['How do I reset my password?','Click "Forgot password" on the sign-in page and follow the email link.'],
  ['How do price alerts work?','Set a target price for any asset. We monitor prices every 30 seconds and send you an email the moment it crosses your target.'],
  ['Can I export my portfolio data?','Yes — go to Portfolio → Export to download a CSV of all your holdings and transactions.'],
  ['What data sources do you use?','Crypto data from CoinGecko, stock data from Finnhub and Alpha Vantage.'],
  ['Is there a mobile app?','Our web app is fully responsive and works great on mobile. A native app is on our roadmap.'],
];

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'', category:'general' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Required';
    if (!form.message.trim() || form.message.length < 20) e.message = 'Min 20 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await contactAPI.submit(form);
      setSent(true);
      toast.success('Message sent successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send. Please try again.');
    }
    setLoading(false);
  };

  return (
    <PublicLayout>

      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,rgba(0,212,255,0.07) 0%,rgba(123,47,247,0.07) 100%)', borderBottom:'1px solid var(--border)', padding:'72px 0 56px' }}>
        <div className="container" style={{ textAlign:'center', maxWidth:600, margin:'0 auto' }}>
          <FadeUp>
            <p className="section-eyebrow">Contact Us</p>
            <h1 style={{ fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, marginBottom:16 }}>
              How Can We <span className="gradient-text">Help You?</span>
            </h1>
            <p style={{ color:'var(--text-2)', fontSize:15.5 }}>
              Got a question, found a bug, or want to suggest a feature? We read every message.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* Contact info strip */}
      <div style={{ background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="grid-3" style={{ padding:'32px 0' }}>
            {contactInfo.map((c, i) => (
              <FadeUp key={c.title} delay={i*0.08}>
                <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                  <div style={{ width:44, height:44, borderRadius:13, background:`${c.color}12`, border:`1px solid ${c.color}22`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <c.icon size={20} color={c.color} />
                  </div>
                  <div>
                    <p style={{ fontSize:12, color:'var(--text-3)', fontWeight:600, marginBottom:2 }}>{c.title}</p>
                    <p style={{ fontSize:14.5, fontWeight:600, color:'var(--text-1)', marginBottom:1 }}>{c.value}</p>
                    <p style={{ fontSize:12, color:'var(--text-3)' }}>{c.sub}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'5fr 4fr', gap:48, alignItems:'start' }}>

            {/* Form */}
            <FadeUp>
              <div className="card" style={{ padding:36 }}>
                {sent ? (
                  <div style={{ textAlign:'center', padding:'40px 0' }}>
                    <div style={{ width:72, height:72, borderRadius:'50%', background:'rgba(0,255,136,0.1)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
                      <CheckCircle size={36} color="var(--green)" />
                    </div>
                    <h2 style={{ marginBottom:10 }}>Message Sent!</h2>
                    <p style={{ color:'var(--text-2)', marginBottom:8 }}>
                      We'll reply to <strong style={{ color:'var(--text-1)' }}>{form.email}</strong> within 24 hours.
                    </p>
                    <p style={{ fontSize:13, color:'var(--text-3)', marginBottom:28 }}>Check your inbox for a confirmation email.</p>
                    <button onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'', category:'general' }); }}
                      className="btn btn-ghost btn-sm">Send another message</button>
                  </div>
                ) : (
                  <>
                    <h2 style={{ marginBottom:6, fontSize:'1.3rem' }}>Send a Message</h2>
                    <p style={{ color:'var(--text-2)', fontSize:14, marginBottom:28 }}>Fill in the form and we'll get back to you shortly.</p>

                    <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:18 }}>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                        {[['name','Your Name','text'],['email','Email Address','email']].map(([k, ph, t]) => (
                          <div key={k} className="form-group">
                            <label className="form-label">{ph} *</label>
                            <input type={t} className={`input${errors[k] ? ' error' : ''}`} placeholder={ph} value={form[k]} onChange={set(k)} />
                            {errors[k] && <span className="form-error"><AlertCircle size={12}/>{errors[k]}</span>}
                          </div>
                        ))}
                      </div>

                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                        <div className="form-group">
                          <label className="form-label">Category</label>
                          <select className="input" value={form.category} onChange={set('category')}>
                            {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Subject *</label>
                          <input className={`input${errors.subject ? ' error' : ''}`} placeholder="Brief subject" value={form.subject} onChange={set('subject')} />
                          {errors.subject && <span className="form-error"><AlertCircle size={12}/>{errors.subject}</span>}
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Message *</label>
                        <textarea className={`input${errors.message ? ' error' : ''}`} rows={5} placeholder="Describe your issue or question in detail..." value={form.message} onChange={set('message')} />
                        <span style={{ fontSize:12, color: form.message.length < 20 ? 'var(--text-3)' : 'var(--green)' }}>{form.message.length} / 5000 characters</span>
                        {errors.message && <span className="form-error"><AlertCircle size={12}/>{errors.message}</span>}
                      </div>

                      <button type="submit" disabled={loading} className="btn btn-primary" style={{ alignSelf:'flex-start', padding:'12px 32px' }}>
                        {loading ? (
                          <span style={{ display:'flex', alignItems:'center', gap:10 }}>
                            <div style={{ width:16, height:16, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
                            Sending...
                          </span>
                        ) : 'Send Message →'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </FadeUp>

            {/* FAQ */}
            <FadeUp delay={0.1}>
              <div>
                <h2 style={{ marginBottom:20, fontSize:'1.3rem' }}>Frequently Asked Questions</h2>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {faqs.map(([q, a], i) => (
                    <div key={i} className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 18px', gap:12 }}>
                        <span style={{ fontSize:14, fontWeight:600, color:'var(--text-1)' }}>{q}</span>
                        <span style={{ fontSize:18, color:'var(--cyan)', flexShrink:0, transition:'transform .25s', transform: openFaq===i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                      </div>
                      {openFaq === i && (
                        <div style={{ padding:'0 18px 16px', borderTop:'1px solid var(--border)' }}>
                          <p style={{ fontSize:13.5, color:'var(--text-2)', lineHeight:1.75, paddingTop:12, margin:0 }}>{a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div style={{ background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:14, padding:'20px 22px', marginTop:24 }}>
                  <p style={{ fontWeight:600, marginBottom:6, fontSize:14.5 }}>Still need help?</p>
                  <p style={{ fontSize:13.5, color:'var(--text-2)', margin:0 }}>Email us directly at <a href="mailto:support@cryptotrack.com" style={{ color:'var(--cyan)' }}>support@cryptotrack.com</a> and we'll respond within 24 hours.</p>
                </div>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @media(max-width:768px){ .container > div[style*="grid-template-columns:5fr 4fr"]{ grid-template-columns:1fr !important; } form > div[style*="grid-template-columns:1fr 1fr"]{ grid-template-columns:1fr !important; } }`}</style>
    </PublicLayout>
  );
}
