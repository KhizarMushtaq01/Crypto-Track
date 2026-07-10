import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  TrendingUp, Zap, Shield, Bell, BarChart2, ArrowRight,
  Star, CheckCircle, ChevronDown, DollarSign, Activity,
  PieChart, Newspaper, Users, Lock, Globe
} from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import Globe3D from '../components/landing/Globe3D';
import FloatingCoins from '../components/landing/FloatingCoins';
import PriceTicker from '../components/shared/PriceTicker';
import { useQuery } from '@tanstack/react-query';
import { cryptoAPI } from '../services/api';
import { formatPrice, formatPercent } from '../utils/format';

/* ── Scroll-reveal wrapper ────────────────────────────────── */
function Reveal({ children, delay = 0, y = 30 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}>
      {children}
    </motion.div>
  );
}

/* ── Data ─────────────────────────────────────────────────── */
const stats = [
  { value: '$2.5T+',  label: 'Market Cap Tracked',   icon: DollarSign },
  { value: '25K+',    label: 'Cryptocurrencies',      icon: Activity   },
  { value: '500K+',   label: 'Active Traders',        icon: Users      },
  { value: '99.9%',   label: 'Platform Uptime',       icon: Shield     },
];

const features = [
  { icon: TrendingUp,  title: 'Real-Time Prices',      color: '#00d4ff', desc: 'Live crypto & stock prices via WebSocket, updated every 30 seconds with zero page refresh.' },
  { icon: Bell,        title: 'Smart Alerts',           color: '#7b2ff7', desc: 'Set custom price alerts and get email notifications the instant markets move to your target.' },
  { icon: PieChart,    title: 'Portfolio Tracking',     color: '#00ff88', desc: 'Track holdings, buy/sell transactions, and real-time P&L across unlimited portfolios.' },
  { icon: BarChart2,   title: 'Advanced Charts',        color: '#ff8c00', desc: 'Interactive area and line charts with 1D, 7D, 1M, 3M, and 1Y timeframes.' },
  { icon: Newspaper,   title: 'Market News',            color: '#ff4757', desc: 'Curated crypto and financial news from top sources, updated continuously.' },
  { icon: Shield,      title: 'Bank-Grade Security',    color: '#f7c32a', desc: 'End-to-end encryption, bcrypt passwords, JWT rotation, 2FA, and account lockout.' },
  { icon: Star,        title: 'Watchlists',             color: '#00d4ff', desc: 'Create multiple watchlists for crypto and stocks, with real-time price tracking.' },
  { icon: Globe,       title: 'Global Coverage',        color: '#7b2ff7', desc: '750+ exchanges, 100+ countries, multi-currency support, and 15+ languages.' },
  { icon: Lock,        title: 'Privacy First',          color: '#00ff88', desc: 'No ads, no data selling. Your portfolio data stays private and encrypted.' },
];

const plans = [
  { name: 'Free',       price: '$0',   period: '/forever',  popular: false, cta: 'Get Started',    features: ['5 Price Alerts','1 Portfolio','1 Watchlist','Basic Charts','News Feed','Email Verification'] },
  { name: 'Pro',        price: '$9',   period: '/month',    popular: true,  cta: 'Start Pro',      features: ['50 Price Alerts','10 Portfolios','Unlimited Watchlists','Advanced Charts','Priority Emails','API Access','Export Data'] },
  { name: 'Enterprise', price: '$49',  period: '/month',    popular: false, cta: 'Contact Sales',  features: ['Unlimited Alerts','Unlimited Portfolios','Team Access','Custom Integrations','Dedicated Support','SLA Guarantee','White Label'] },
];

const testimonials = [
  { name: 'Alex Chen',       role: 'Crypto Trader',      avatar: 'AC', rating: 5, text: 'CryptoTrack transformed how I manage my portfolio. The real-time alerts alone have saved me thousands in missed opportunities.' },
  { name: 'Sarah Johnson',   role: 'Investment Analyst',  avatar: 'SJ', rating: 5, text: 'The cleanest market tracker I\'ve used. Fast data, beautiful charts, and the portfolio analytics are incredibly detailed.' },
  { name: 'Marcus Williams', role: 'DeFi Enthusiast',     avatar: 'MW', rating: 5, text: 'Finally an app that covers both crypto and stocks seamlessly. The news feed and alert system are best-in-class.' },
];

/* ── Live price mini-card ─────────────────────────────────── */
function LivePriceCard({ symbol, name, price, change, delay }) {
  const up = change >= 0;
  return (
    <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.5 }}
      style={{ background: 'rgba(13,17,23,0.85)', backdropFilter: 'blur(16px)', border: '1px solid rgba(0,212,255,0.18)', borderRadius: 14, padding: '12px 16px', minWidth: 150 }}>
      <div style={{ fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase', marginBottom: 4 }}>{name}</div>
      <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'JetBrains Mono,monospace', color: 'var(--text-1)', marginBottom: 2 }}>{formatPrice(price)}</div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: up ? 'var(--green)' : 'var(--red)' }}>
        {up ? '▲' : '▼'} {formatPercent(change)}
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const { data: coins = [] } = useQuery({
    queryKey: ['landing-prices'],
    queryFn: () => cryptoAPI.getMarkets({ limit: 6 }).then(r => r.data),
    refetchInterval: 30000,
  });

  return (
    <PublicLayout>
      {/* ── Price Ticker ── */}
      <PriceTicker />

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden',
        background: 'radial-gradient(ellipse 80% 60% at 50% -5%,rgba(0,212,255,0.13) 0%,transparent 65%), radial-gradient(ellipse 60% 50% at 85% 55%,rgba(123,47,247,0.1) 0%,transparent 55%), var(--bg-primary)' }}>

        {/* Grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)', backgroundSize: '56px 56px', pointerEvents: 'none' }} />

        <div className="container" style={{ width: '100%', padding: '80px 24px' }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>

            {/* Left – copy */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="badge badge-cyan" style={{ marginBottom: 20, display: 'inline-flex', gap: 7 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)', animation: 'livePulse 1.8s ease-in-out infinite' }} />
                Real-time Market Data
              </motion.span>

              <h1 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: 20 }}>
                Track Every{' '}
                <span style={{ background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Market Move
                </span>{' '}
                in Real-Time
              </h1>

              <p style={{ fontSize: 'clamp(0.95rem,4vw,1.0625rem)', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 32, maxWidth: 480 }}>
                The most powerful crypto &amp; stock tracker. Real-time prices, smart alerts, portfolio analytics, and market news — all in one intelligent platform.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
                <Link to="/auth?tab=register" className="btn btn-primary btn-lg">
                  Start Free <ArrowRight size={18} />
                </Link>
                <Link to="/auth" className="btn btn-secondary btn-lg">
                  Sign In
                </Link>
              </div>

              <div style={{ display: 'flex', gap: 'clamp(12px,4vw,24px)', flexWrap: 'wrap' }}>
                {['No credit card', 'Free forever', '2-minute setup'].map(t => (
                  <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 'clamp(0.75rem,3.5vw,0.875rem)', color: 'var(--text-3)' }}>
                    <CheckCircle size={14} color="var(--green)" /> {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right – 3D scene + live cards */}
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}
              className="hero-right" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>

              <div className="floating-coins-wrapper" style={{ animation: 'float 6s ease-in-out infinite', width: '100%', maxWidth: 460, margin: '0 auto' }}>
                <FloatingCoins width={460} height={380} />
              </div>

              {/* Floating price cards */}
              {coins.slice(0, 3).map((coin, i) => (
                <div key={coin.id} className={`floating-card floating-card-${i}`} style={{
                  position: 'absolute',
                  top:  i === 0 ? 20  : i === 1 ? '50%' : 'auto',
                  bottom: i === 2 ? 20 : 'auto',
                  left:  i === 1 ? -20 : 'auto',
                  right: i === 0 ? 0   : i === 2 ? 10 : 'auto',
                  transform: i === 1 ? 'translateY(-50%)' : 'none',
                  zIndex: 10,
                }}>
                  <LivePriceCard
                    name={coin.symbol.toUpperCase()}
                    price={coin.current_price}
                    change={coin.price_change_percentage_24h}
                    delay={0.4 + i * 0.15}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}
          style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, color: 'var(--text-3)' }}>
          <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* ══ STATS STRIP ═══════════════════════════════════════════ */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
        <div className="container">
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div style={{ textAlign: 'center', padding: '4px 0' }}>
                  <s.icon size={22} style={{ color: 'var(--cyan)', margin: '0 auto 10px' }} />
                  <div style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 900, background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 'clamp(0.7rem,3vw,0.8125rem)', color: 'var(--text-3)' }}>{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══════════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <p className="section-eyebrow">Everything You Need</p>
              <h2 className="section-title">Trade Smarter with<br /><span style={{ background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Professional Tools</span></h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>From live prices to portfolio analytics, CryptoTrack gives every investor the edge once reserved for institutions.</p>
            </div>
          </Reveal>
          <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07}>
                <div className="feature-card">
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${f.color}12`, border: `1px solid ${f.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                    <f.icon size={22} color={f.color} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 9 }}>{f.title}</h3>
                  <p style={{ fontSize: 'clamp(0.75rem,3.5vw,0.875rem)', color: 'var(--text-2)', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GLOBE SECTION ═════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="globe-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <Reveal>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Globe3D size={360} />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="section-eyebrow">Global Coverage</p>
              <h2 style={{ fontSize: 'clamp(1.5rem,4vw,2.6rem)', fontWeight: 800, marginBottom: 18 }}>
                Markets from Every<br />
                <span style={{ background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Corner of the World</span>
              </h2>
              <p style={{ color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 28, fontSize: 'clamp(0.875rem,3.5vw,0.9375rem)' }}>
                Track assets from 750+ exchanges across 100+ countries. From Bitcoin to blue-chip stocks, get comprehensive market coverage in one unified platform.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {['25,000+ cryptocurrencies tracked in real-time', 'All major US stock exchanges', 'Multi-currency display support', 'Forex rates and commodity data'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 'clamp(0.8rem,3.5vw,0.9rem)', color: 'var(--text-2)' }}>
                    <CheckCircle size={16} color="var(--green)" style={{ flexShrink: 0 }} /> {item}
                  </div>
                ))}
              </div>
              <Link to="/auth?tab=register" className="btn btn-primary">
                Explore Markets <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <p className="section-eyebrow">Trusted by Traders</p>
              <h2 className="section-title">Loved by <span style={{ background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>500K+ Investors</span></h2>
            </div>
          </Reveal>
          <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.12}>
                <div className="card card-hover" style={{ padding: 26, height: '100%' }}>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} style={{ fontSize: 14, color: 'var(--gold)' }}>★</span>
                    ))}
                  </div>
                  <p style={{ fontSize: 'clamp(0.8rem,3.5vw,0.875rem)', color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{t.text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--grad-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRICING ═══════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <p className="section-eyebrow">Pricing</p>
              <h2 className="section-title">Simple, Transparent Pricing</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>Start free. Upgrade when you need more power.</p>
            </div>
          </Reveal>
          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, maxWidth: 920, margin: '0 auto' }}>
            {plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.1}>
                <div className="pricing-card" style={{ position: 'relative' }}>
                  {plan.popular && (
                    <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)' }}>
                      <span className="badge badge-cyan" style={{ fontSize: 11, padding: '4px 14px', whiteSpace: 'nowrap' }}>Most Popular</span>
                    </div>
                  )}
                  <div style={{ marginBottom: 24 }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 10 }}>{plan.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                      <span style={{ fontSize: 'clamp(1.5rem,5vw,2.4rem)', fontWeight: 900, background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{plan.price}</span>
                      <span style={{ fontSize: 13.5, color: 'var(--text-3)' }}>{plan.period}</span>
                    </div>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, flex: 1, marginBottom: 28 }}>
                    {plan.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'clamp(0.75rem,3.5vw,0.875rem)', color: 'var(--text-2)' }}>
                        <CheckCircle size={14} color="var(--green)" style={{ flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/auth?tab=register"
                    className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ width: '100%', justifyContent: 'center' }}>
                    {plan.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ════════════════════════════════════════════ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 24, padding: 'clamp(32px,8vw,56px) clamp(24px,6vw,40px)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(0,212,255,0.07) 0%,transparent 70%)', pointerEvents: 'none' }} />
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.4rem)', fontWeight: 800, marginBottom: 14, position: 'relative' }}>
                Ready to Trade Smarter?
              </h2>
              <p style={{ color: 'var(--text-2)', marginBottom: 32, fontSize: 'clamp(0.875rem,4vw,1rem)', lineHeight: 1.6, position: 'relative' }}>
                Join half a million traders who rely on CryptoTrack every day to make smarter investment decisions.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
                <Link to="/auth?tab=register" className="btn btn-primary btn-lg">
                  Get Started Free <ArrowRight size={18} />
                </Link>
                <Link to="/about" className="btn btn-ghost btn-lg">Learn More</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
        }
        
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .5; transform: scale(1.3); }
        }
        
        /* Mobile Responsive Styles */
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          
          .hero-right {
            min-height: 350px !important;
          }
          
          .floating-coins-wrapper {
            max-width: 380px !important;
          }
          
          .floating-card-0 {
            top: 0 !important;
            right: -10px !important;
          }
          
          .floating-card-1 {
            left: -10px !important;
            top: 50% !important;
          }
          
          .floating-card-2 {
            bottom: 0 !important;
            right: 0 !important;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px !important;
          }
          
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
          
          .globe-section {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center !important;
          }
          
          .globe-section > div:last-child {
            text-align: center !important;
          }
          
          .globe-section > div:last-child div {
            align-items: center !important;
          }
          
          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
          
          .pricing-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
            max-width: 700px !important;
          }
        }
        
        @media (max-width: 768px) {
          .hero-right {
            min-height: 300px !important;
          }
          
          .floating-coins-wrapper {
            max-width: 300px !important;
          }
          
          .floating-card-0,
          .floating-card-1,
          .floating-card-2 {
            transform: scale(0.85) !important;
          }
          
          .floating-card-1 {
            transform: translateY(-50%) scale(0.85) !important;
          }
          
          .features-grid {
            grid-template-columns: 1fr !important;
          }
          
          .testimonials-grid {
            grid-template-columns: 1fr !important;
          }
          
          .pricing-grid {
            grid-template-columns: 1fr !important;
            max-width: 400px !important;
          }
          
          .stats-grid {
            gap: 20px !important;
          }
        }
        
        @media (max-width: 480px) {
          .hero-right {
            min-height: 250px !important;
          }
          
          .floating-coins-wrapper {
            max-width: 260px !important;
          }
          
          .floating-card-0,
          .floating-card-1,
          .floating-card-2 {
            transform: scale(0.7) !important;
          }
          
          .floating-card-1 {
            transform: translateY(-50%) scale(0.7) !important;
          }
          
          .floating-card-0 {
            right: -30px !important;
          }
          
          .floating-card-2 {
            right: -20px !important;
          }
          
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </PublicLayout>
  );
}