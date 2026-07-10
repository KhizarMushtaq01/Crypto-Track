import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Heart, Globe, ArrowRight, CheckCircle, Users, Zap, TrendingUp, Shield, BarChart2 } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-60px' }} transition={{ duration:.65, delay, ease:[.25,.46,.45,.94] }}>
    {children}
  </motion.div>
);

const stats = [
  { value:'25K+',  label:'Cryptocurrencies' },
  { value:'750+',  label:'Exchanges tracked' },
  { value:'500K+', label:'Active users' },
  { value:'99.9%', label:'Platform uptime' },
];

const values = [
  { icon: Target,  title:'Accuracy First',      color:'var(--cyan)',   desc:'We source data from the most reliable APIs and display it transparently — including any delays or limitations.' },
  { icon: Heart,   title:'User-Centric',         color:'var(--purple)', desc:'Every feature is built for real traders and investors. We listen to feedback and ship improvements fast.' },
  { icon: Shield,  title:'Privacy & Security',   color:'var(--green)',  desc:'Bank-grade encryption, zero ad tracking, and full data ownership for every user.' },
  { icon: Globe,   title:'Global Access',        color:'var(--orange)', desc:'Multi-currency support, 15+ languages, and coverage of crypto markets from every corner of the world.' },
];

const team = [
  { name:'Alex Chen',         role:'Co-founder & CEO',     avatar:'AC', bio:'Ex-Goldman Sachs quant trader with 12 years in financial markets.' },
  { name:'Sarah Kim',         role:'Co-founder & CTO',     avatar:'SK', bio:'Former Google engineer. Built high-frequency trading systems at two fintech startups.' },
  { name:'Marcus Williams',   role:'Head of Product',       avatar:'MW', bio:'Previously led product at Coinbase. Passionate about making finance accessible to everyone.' },
  { name:'Priya Sharma',      role:'Head of Data',          avatar:'PS', bio:'PhD in Computational Finance from MIT. Specialises in real-time market data pipelines.' },
];

export default function AboutPage() {
  return (
    <PublicLayout>

      {/* ── Hero ── */}
      <section style={{ padding:'96px 0 80px', background:'linear-gradient(135deg,rgba(0,212,255,0.07) 0%,rgba(123,47,247,0.07) 100%)', borderBottom:'1px solid var(--border)' }}>
        <div className="container" style={{ textAlign:'center', maxWidth:760, margin:'0 auto' }}>
          <FadeUp>
            <p className="section-eyebrow">About CryptoTrack</p>
            <h1 style={{ fontSize:'clamp(2.2rem,5vw,3.6rem)', fontWeight:800, marginBottom:20 }}>
              Building the Future of<br />
              <span className="gradient-text">Market Intelligence</span>
            </h1>
            <p className="section-sub" style={{ margin:'0 auto 36px', maxWidth:580 }}>
              Founded in 2024 with a simple mission — make professional-grade market data, analytics, and alerts accessible to every investor in the world.
            </p>
            <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
              <Link to="/auth?tab=register" className="btn btn-primary btn-lg">Start Free <ArrowRight size={18}/></Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'48px 0' }}>
        <div className="container">
          <div className="grid-4">
            {stats.map((s, i) => (
              <FadeUp key={s.label} delay={i*0.08}>
                <div style={{ textAlign:'center', padding:'8px 0' }}>
                  <div className="gradient-text" style={{ fontSize:'2.2rem', fontWeight:800, marginBottom:4 }}>{s.value}</div>
                  <div style={{ fontSize:13.5, color:'var(--text-3)' }}>{s.label}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center' }}>
            <FadeUp>
              <p className="section-eyebrow">Our Mission</p>
              <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.6rem)', marginBottom:20 }}>Democratising Financial Data for Everyone</h2>
              <p style={{ color:'var(--text-2)', fontSize:15, lineHeight:1.85, marginBottom:20 }}>
                For too long, real-time market data was locked behind expensive Bloomberg terminals and institutional tools. We built CryptoTrack to change that — giving every retail investor the same quality of data and analytics that professionals use.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {['Real-time data for crypto & stocks','Advanced portfolio analytics','Intelligent price alert system','No paywalls on core features'].map(item => (
                  <div key={item} style={{ display:'flex', alignItems:'center', gap:10, fontSize:14.5, color:'var(--text-2)' }}>
                    <CheckCircle size={17} color="var(--green)" style={{ flexShrink:0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:20, padding:32 }}>
                {[
                  { icon:TrendingUp, label:'Crypto Markets', value:'25,000+', color:'var(--cyan)' },
                  { icon:BarChart2,  label:'Stocks & ETFs',  value:'10,000+', color:'var(--purple)' },
                  { icon:Users,      label:'Active Users',   value:'500K+',  color:'var(--green)' },
                  { icon:Zap,        label:'Alerts Sent',    value:'2M+',    color:'var(--orange)' },
                ].map(({ icon:Icon, label, value, color }) => (
                  <div key={label} style={{ display:'flex', alignItems:'center', gap:16, padding:'14px 0', borderBottom:'1px solid var(--border)' }}
                    className="last-no-border">
                    <div style={{ width:42, height:42, borderRadius:12, background:`${color}14`, border:`1px solid ${color}24`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <Icon size={20} color={color} />
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:'var(--text-3)', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase' }}>{label}</div>
                      <div style={{ fontSize:20, fontWeight:800, color:'var(--text-1)' }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section" style={{ background:'var(--bg-secondary)' }}>
        <div className="container">
          <FadeUp>
            <div style={{ textAlign:'center', marginBottom:52 }}>
              <p className="section-eyebrow">Our Values</p>
              <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.6rem)' }}>What We Stand For</h2>
            </div>
          </FadeUp>
          <div className="grid-4">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i*0.1}>
                <div className="feature-card">
                  <div style={{ width:48, height:48, borderRadius:14, background:`${v.color}12`, border:`1px solid ${v.color}22`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18 }}>
                    <v.icon size={22} color={v.color} />
                  </div>
                  <h3 style={{ fontSize:'1.05rem', marginBottom:10 }}>{v.title}</h3>
                  <p style={{ fontSize:13.5, color:'var(--text-2)', lineHeight:1.75 }}>{v.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section">
        <div className="container">
          <FadeUp>
            <div style={{ textAlign:'center', marginBottom:52 }}>
              <p className="section-eyebrow">The Team</p>
              <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.6rem)' }}>People Behind CryptoTrack</h2>
            </div>
          </FadeUp>
          <div className="grid-4">
            {team.map((m, i) => (
              <FadeUp key={m.name} delay={i*0.08}>
                <div className="card card-hover" style={{ padding:24, textAlign:'center' }}>
                  <div style={{ width:64, height:64, borderRadius:'50%', background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:800, color:'#fff', margin:'0 auto 16px' }}>
                    {m.avatar}
                  </div>
                  <h3 style={{ fontSize:'1rem', marginBottom:4 }}>{m.name}</h3>
                  <p style={{ fontSize:12.5, color:'var(--cyan)', fontWeight:600, marginBottom:10 }}>{m.role}</p>
                  <p style={{ fontSize:13, color:'var(--text-3)', lineHeight:1.65 }}>{m.bio}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ background:'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign:'center', maxWidth:640, margin:'0 auto' }}>
          <FadeUp>
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:24, padding:'52px 40px' }}>
              <h2 style={{ fontSize:'2rem', marginBottom:14 }}>Ready to Track Smarter?</h2>
              <p style={{ color:'var(--text-2)', marginBottom:28 }}>Join half a million traders who rely on CryptoTrack every day.</p>
              <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
                <Link to="/auth?tab=register" className="btn btn-primary btn-lg">Get Started Free <ArrowRight size={18}/></Link>
                <Link to="/contact" className="btn btn-ghost btn-lg">Talk to Us</Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <style>{`.last-no-border:last-child { border-bottom: none !important; } @media(max-width:768px){ .container > div[style*="grid-template-columns:1fr 1fr"] { grid-template-columns:1fr !important; } }`}</style>
    </PublicLayout>
  );
}
