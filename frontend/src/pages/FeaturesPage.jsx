import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Zap, Shield, Bell, BarChart2, ArrowRight,
  Star, CheckCircle, ChevronDown, DollarSign, Activity,
  PieChart, Newspaper, Users, Lock, Globe, Rocket,
  Database, Clock, Smartphone, Cloud, Brain, Award,
  Gift, Sparkles, Trophy, Target, Briefcase, LineChart,
  Wallet, CreditCard, RefreshCw, Layers, Sliders, Cpu,
  Server, Key, Fingerprint, Mail, MessageSquare, Phone,
  Headphones, BookOpen, Video, Download, Upload,
  Code, Terminal
} from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';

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

/* ── Feature Category Component ──────────────────────────── */
function FeatureCategory({ title, icon: Icon, description, features, reverse }) {
  // Map icons to emoji for visual representation
  const getEmoji = (IconComponent) => {
    const iconMap = {
      TrendingUp: '📈',
      Bell: '🔔',
      PieChart: '📊',
      Shield: '🛡️',
      Globe: '🌍',
      Users: '👥',
      [TrendingUp]: '📈',
      [Bell]: '🔔',
      [PieChart]: '📊',
      [Shield]: '🛡️',
      [Globe]: '🌍',
      [Users]: '👥',
    };
    return iconMap[IconComponent] || '🚀';
  };

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: reverse ? '1fr 1fr' : '1fr 1fr', 
      gap: 60, 
      alignItems: 'center',
      marginBottom: 80
    }} className="feature-category-grid">
      <Reveal delay={0.1}>
        <div>
          <div style={{ 
            width: 56, 
            height: 56, 
            borderRadius: 16, 
            background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(123,47,247,0.1))',
            border: '1px solid rgba(0,212,255,0.2)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            marginBottom: 24
          }}>
            <Icon size={28} color="#00d4ff" />
          </div>
          <h2 style={{ fontSize: 'clamp(1.5rem,4vw,2rem)', fontWeight: 800, marginBottom: 16 }}>
            {title}
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 32, fontSize: 'clamp(0.875rem,3.5vw,1rem)' }}>
            {description}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {features.map((feature, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <CheckCircle size={18} color="#00ff88" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <h4 style={{ fontWeight: 700, marginBottom: 4, fontSize: 'clamp(0.875rem,3.5vw,0.9375rem)' }}>
                    {feature.title}
                  </h4>
                  <p style={{ fontSize: 'clamp(0.75rem,3.5vw,0.8125rem)', color: 'var(--text-3)' }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(0,212,255,0.03), rgba(123,47,247,0.03))',
          borderRadius: 24,
          padding: 40,
          border: '1px solid rgba(0,212,255,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: 80, marginBottom: 20 }}>
            {getEmoji(Icon)}
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 12 }}>
            {title} at a Glance
          </h3>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 12,
            textAlign: 'left',
            marginTop: 24
          }}>
            {features.slice(0, 4).map((feature, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 10,
                padding: '8px 12px',
                background: 'rgba(0,212,255,0.05)',
                borderRadius: 12,
                fontSize: 'clamp(0.75rem,3.5vw,0.8125rem)'
              }}>
                <Sparkles size={14} color="#00d4ff" />
                <span>{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ── Feature Card Component ───────────────────────────────── */
function FeatureCard({ icon: Icon, title, description, color, delay }) {
  return (
    <Reveal delay={delay}>
      <motion.div 
        className="card card-hover"
        style={{ padding: 28, height: '100%', background: 'var(--bg-card)', borderRadius: 16 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <div style={{ 
          width: 52, 
          height: 52, 
          borderRadius: 14, 
          background: `${color}12`, 
          border: `1px solid ${color}22`, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          marginBottom: 20 
        }}>
          <Icon size={24} color={color} />
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 12 }}>{title}</h3>
        <p style={{ fontSize: 'clamp(0.75rem,3.5vw,0.875rem)', color: 'var(--text-2)', lineHeight: 1.6 }}>
          {description}
        </p>
      </motion.div>
    </Reveal>
  );
}

/* ── Comparison Table ─────────────────────────────────────── */
function ComparisonTable() {
  const features = [
    { name: 'Real-time Prices', free: true, pro: true, enterprise: true },
    { name: 'Price Alerts', free: '5', pro: '50', enterprise: 'Unlimited' },
    { name: 'Portfolios', free: '1', pro: '10', enterprise: 'Unlimited' },
    { name: 'Watchlists', free: '1', pro: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Advanced Charts', free: false, pro: true, enterprise: true },
    { name: 'API Access', free: false, pro: true, enterprise: true },
    { name: 'Export Data', free: false, pro: true, enterprise: true },
    { name: 'Team Access', free: false, pro: false, enterprise: true },
    { name: 'Priority Support', free: false, pro: false, enterprise: true },
    { name: 'Custom Integrations', free: false, pro: false, enterprise: true },
  ];

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--border)' }}>
            <th style={{ textAlign: 'left', padding: '16px 12px', fontWeight: 700 }}>Feature</th>
            <th style={{ textAlign: 'center', padding: '16px 12px', fontWeight: 700 }}>Free</th>
            <th style={{ textAlign: 'center', padding: '16px 12px', fontWeight: 700, background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(123,47,247,0.05))' }}>Pro</th>
            <th style={{ textAlign: 'center', padding: '16px 12px', fontWeight: 700 }}>Enterprise</th>
           </tr>
        </thead>
        <tbody>
          {features.map((feature, i) => (
            <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '14px 12px', fontWeight: 500 }}>{feature.name}</td>
              <td style={{ textAlign: 'center', padding: '14px 12px' }}>
                {feature.free === true ? <CheckCircle size={18} color="#00ff88" /> : 
                 feature.free === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                 <span style={{ fontWeight: 600 }}>{feature.free}</span>}
              </td>
              <td style={{ textAlign: 'center', padding: '14px 12px', background: 'rgba(0,212,255,0.02)' }}>
                {feature.pro === true ? <CheckCircle size={18} color="#00ff88" /> : 
                 feature.pro === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                 <span style={{ fontWeight: 600 }}>{feature.pro}</span>}
              </td>
              <td style={{ textAlign: 'center', padding: '14px 12px' }}>
                {feature.enterprise === true ? <CheckCircle size={18} color="#00ff88" /> : 
                 feature.enterprise === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                 <span style={{ fontWeight: 600 }}>{feature.enterprise}</span>}
              </td>
             </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Integration Card ─────────────────────────────────────── */
function IntegrationCard({ name, icon: Icon, description }) {
  return (
    <motion.div 
      className="card card-hover"
      style={{ padding: 24, textAlign: 'center', background: 'var(--bg-card)', borderRadius: 16 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      <div style={{ 
        width: 56, 
        height: 56, 
        borderRadius: '50%', 
        background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(123,47,247,0.1))',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        margin: '0 auto 16px' 
      }}>
        <Icon size={24} color="#00d4ff" />
      </div>
      <h4 style={{ fontWeight: 700, marginBottom: 8 }}>{name}</h4>
      <p style={{ fontSize: 'clamp(0.7rem,3.5vw,0.75rem)', color: 'var(--text-3)' }}>
        {description}
      </p>
    </motion.div>
  );
}

/* ── FAQ Component ────────────────────────────────────────── */
function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div style={{ 
      borderBottom: '1px solid var(--border)',
      padding: '20px 0'
    }}>
      <button
        onClick={onClick}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <h3 style={{ fontSize: 'clamp(0.95rem,4vw,1rem)', fontWeight: 600, color: 'var(--text-1)' }}>{question}</h3>
        <ChevronDown 
          size={20} 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
            flexShrink: 0,
            color: 'var(--text-2)'
          }} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ 
              color: 'var(--text-2)', 
              lineHeight: 1.7, 
              marginTop: 16,
              fontSize: 'clamp(0.8rem,3.5vw,0.875rem)'
            }}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FeaturesPage() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      q: "How accurate is the real-time data?",
      a: "Our data is sourced directly from 750+ exchanges via WebSocket connections with <100ms latency. We aggregate and verify data from multiple sources to ensure accuracy and reliability."
    },
    {
      q: "Is my portfolio data secure?",
      a: "Absolutely. We use bank-grade AES-256 encryption for all sensitive data, bcrypt for passwords, JWT tokens with refresh rotation, and optional 2FA. We never share or sell your data."
    },
    {
      q: "Can I sync across multiple devices?",
      a: "Yes! Your portfolios, watchlists, and alerts sync automatically across all your devices when you're logged into your account."
    },
    {
      q: "Do you support stocks as well as crypto?",
      a: "Yes! CryptoTrack supports both cryptocurrencies and major US stocks (NYSE, NASDAQ). We're continuously adding more markets and asset classes."
    },
    {
      q: "Is there an API for developers?",
      a: "Pro and Enterprise plans include API access with rate limits up to 1000 requests/minute. Documentation is available in our developer portal."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes, you can cancel your Pro subscription at any time from your account settings. No questions asked, no hidden fees."
    }
  ];

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        padding: '80px 0 60px',
        background: 'linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(123,47,247,0.03) 100%)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container" style={{ textAlign: 'center', padding: '0 20px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Sparkles size={28} style={{ color: '#00d4ff' }} />
              <span className="badge badge-cyan">Powerful Features</span>
            </div>
            
            <h1 style={{ 
              fontSize: 'clamp(2rem,5vw,3.8rem)', 
              fontWeight: 900, 
              marginBottom: 16,
              background: 'var(--grad-main)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Everything You Need to<br />Trade Smarter
            </h1>
            
            <p style={{ fontSize: 'clamp(1rem,4vw,1.2rem)', color: 'var(--text-2)', maxWidth: 650, margin: '0 auto' }}>
              Professional-grade tools, real-time data, and intelligent analytics — all in one platform
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section style={{ padding: '60px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: 32,
            textAlign: 'center'
          }}>
            {[
              { value: '<100ms', label: 'Data Latency', icon: Zap },
              { value: '99.99%', label: 'Uptime SLA', icon: Activity },
              { value: '750+', label: 'Exchanges', icon: Globe },
              { value: '24/7', label: 'Support', icon: Headphones },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <div>
                    <Icon size={28} style={{ color: '#00d4ff', marginBottom: 12 }} />
                    <div style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 900, marginBottom: 4, color: 'var(--text-1)' }}>
                      {stat.value}
                    </div>
                    <div style={{ color: 'var(--text-3)', fontSize: 'clamp(0.7rem,3vw,0.875rem)' }}>
                      {stat.label}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <p className="section-eyebrow">Core Platform</p>
              <h2 className="section-title">Professional Tools for<br />Serious Investors</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                Every feature is designed to give you the edge you need in today's fast-moving markets
              </p>
            </div>
          </Reveal>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: 24 
          }}>
            <FeatureCard 
              icon={TrendingUp} 
              title="Real-Time Market Data" 
              description="Live prices from 750+ exchanges with WebSocket streaming. <100ms latency for critical market moves."
              color="#00d4ff"
              delay={0}
            />
            <FeatureCard 
              icon={Bell} 
              title="Smart Price Alerts" 
              description="Set custom alerts for price targets, volume spikes, and news events. Get notified via email or webhook."
              color="#7b2ff7"
              delay={0.05}
            />
            <FeatureCard 
              icon={PieChart} 
              title="Portfolio Analytics" 
              description="Track P&L, asset allocation, and performance metrics across unlimited portfolios with historical data."
              color="#00ff88"
              delay={0.1}
            />
            <FeatureCard 
              icon={BarChart2} 
              title="Advanced Charts" 
              description="Interactive charts with multiple timeframes, technical indicators, and drawing tools."
              color="#ff8c00"
              delay={0.15}
            />
            <FeatureCard 
              icon={Newspaper} 
              title="Curated News Feed" 
              description="Aggregated news from top crypto and financial sources with sentiment analysis."
              color="#ff4757"
              delay={0.2}
            />
            <FeatureCard 
              icon={Star} 
              title="Smart Watchlists" 
              description="Create multiple watchlists for crypto and stocks with real-time price tracking and alerts."
              color="#00d4ff"
              delay={0.25}
            />
            <FeatureCard 
              icon={Database} 
              title="Historical Data" 
              description="Access historical price data for backtesting and analysis. Export to CSV/JSON."
              color="#7b2ff7"
              delay={0.3}
            />
            <FeatureCard 
              icon={Cloud} 
              title="Cloud Sync" 
              description="Your data syncs automatically across all your devices. Access anywhere, anytime."
              color="#00ff88"
              delay={0.35}
            />
            <FeatureCard 
              icon={Shield} 
              title="Bank-Grade Security" 
              description="AES-256 encryption, 2FA, JWT rotation, and regular security audits."
              color="#ff8c00"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Deep Dive: Real-Time Data */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <FeatureCategory
            title="Real-Time Market Data"
            icon={TrendingUp}
            description="Never miss a price movement with our ultra-low latency market data infrastructure. Stream live prices directly from exchanges via WebSocket connections."
            features={[
              { title: "WebSocket Streaming", description: "Direct WebSocket connections for real-time price updates with <100ms latency." },
              { title: "Multi-Exchange Aggregation", description: "Consolidated data from 750+ exchanges with volume-weighted averages." },
              { title: "Price Change Detection", description: "Instant alerts when prices cross your defined thresholds." },
              { title: "Historical Backfill", description: "Seamless historical data access for charts and analysis." }
            ]}
            reverse={false}
          />
        </div>
      </section>

      {/* Deep Dive: Smart Alerts */}
      <section className="section">
        <div className="container">
          <FeatureCategory
            title="Smart Alert System"
            icon={Bell}
            description="Never miss important market movements. Create sophisticated alerts based on price, volume, volatility, and news sentiment."
            features={[
              { title: "Multiple Trigger Types", description: "Price targets, percentage changes, volume spikes, and news mentions." },
              { title: "Flexible Delivery", description: "Email notifications, webhooks, or HTTP callbacks to your endpoints." },
              { title: "Custom Schedules", description: "Set alerts during specific trading sessions or timeframes." },
              { title: "Alert History", description: "Track all triggered alerts with timestamps and price data." }
            ]}
            reverse={true}
          />
        </div>
      </section>

      {/* Deep Dive: Portfolio Management */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <FeatureCategory
            title="Portfolio Management"
            icon={PieChart}
            description="Track your entire investment portfolio with precision. Real-time P&L, asset allocation, and performance metrics."
            features={[
              { title: "Multi-Portfolio Support", description: "Create separate portfolios for different strategies or account types." },
              { title: "Transaction History", description: "Log buys, sells, dividends, and transfers with full history." },
              { title: "Performance Metrics", description: "Track ROI, daily P&L, all-time performance, and more." },
              { title: "Tax Reporting", description: "Export transaction history for tax preparation (coming soon)." }
            ]}
            reverse={false}
          />
        </div>
      </section>

      {/* Security Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <Reveal>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Shield size={24} style={{ color: '#00d4ff' }} />
                <span className="badge badge-cyan">Enterprise Security</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 800, marginBottom: 16, color: 'var(--text-1)' }}>
                Your Security is Our Priority
              </h2>
              <p style={{ color: 'var(--text-2)', maxWidth: 600, margin: '0 auto' }}>
                We implement industry-leading security measures to protect your data
              </p>
            </Reveal>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: 24 
          }}>
            {[
              { icon: Lock, title: "End-to-End Encryption", desc: "All data encrypted with AES-256" },
              { icon: Fingerprint, title: "2FA Support", desc: "Optional two-factor authentication" },
              { icon: Key, title: "JWT with Refresh Rotation", desc: "Secure token management" },
              { icon: Server, title: "Regular Audits", desc: "Third-party security audits" },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="card" style={{ padding: 24, textAlign: 'center', background: 'var(--bg-card)', borderRadius: 16 }}>
                  <item.icon size={32} style={{ color: '#00d4ff', marginBottom: 16 }} />
                  <h3 style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-1)' }}>{item.title}</h3>
                  <p style={{ fontSize: 'clamp(0.75rem,3.5vw,0.8125rem)', color: 'var(--text-3)' }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 800, marginBottom: 16, color: 'var(--text-1)' }}>
                Compare Plans
              </h2>
              <p style={{ color: 'var(--text-2)', maxWidth: 600, margin: '0 auto' }}>
                Choose the plan that fits your trading needs
              </p>
            </div>
          </Reveal>
          
          <ComparisonTable />
          
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/auth?tab=register" className="btn btn-primary btn-lg">
              Get Started Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Layers size={24} style={{ color: '#00d4ff' }} />
                <span className="badge badge-cyan">Integrations</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 800, marginBottom: 16, color: 'var(--text-1)' }}>
                Connect Your Favorite Tools
              </h2>
              <p style={{ color: 'var(--text-2)', maxWidth: 600, margin: '0 auto' }}>
                Seamless integration with popular platforms and services
              </p>
            </div>
          </Reveal>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
            gap: 20 
          }}>
            {[
              { name: "TradingView", icon: TrendingUp, desc: "Chart integration" },
              { name: "Telegram", icon: MessageSquare, desc: "Bot notifications" },
              { name: "Discord", icon: MessageSquare, desc: "Webhook alerts" },
              { name: "Slack", icon: MessageSquare, desc: "Team notifications" },
              { name: "Zapier", icon: Zap, desc: "5000+ apps" },
              { name: "Webhook API", icon: Code, desc: "Custom endpoints" },
            ].map((integration, i) => (
              <IntegrationCard key={integration.name} {...integration} />
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.04) 0%, rgba(123,47,247,0.02) 100%)' }}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            <Reveal>
              <div style={{ marginBottom: 32 }}>
                <Terminal size={48} style={{ color: '#00d4ff', marginBottom: 16 }} />
                <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 800, marginBottom: 16, color: 'var(--text-1)' }}>
                  Powerful API for Developers
                </h2>
                <p style={{ color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 24 }}>
                  Build custom applications and automations with our comprehensive REST API. 
                  Access real-time and historical market data, manage alerts, and more.
                </p>
                <div style={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border)', 
                  borderRadius: 12, 
                  padding: 20,
                  textAlign: 'left',
                  fontFamily: 'monospace',
                  fontSize: 'clamp(0.7rem,3.5vw,0.8125rem)',
                  marginBottom: 24
                }}>
                  <div style={{ color: '#00d4ff' }}>$ curl -X GET https://api.cryptotrack.app/v1/markets/bitcoin</div>
                  <div style={{ color: 'var(--text-3)', marginTop: 8 }}>
                    {`{
  "symbol": "BTC-USD",
  "price": 48520.50,
  "change_24h": 2.5,
  "volume": 24500000000
}`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/auth?tab=register" className="btn btn-primary">
                    Get API Access <ArrowRight size={16} />
                  </Link>
                  <button className="btn btn-secondary" onClick={() => window.open('/docs', '_blank')}>
                    View Documentation
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 800, marginBottom: 16, color: 'var(--text-1)' }}>
                Frequently Asked Questions
              </h2>
              <p style={{ color: 'var(--text-2)' }}>
                Everything you need to know about CryptoTrack
              </p>
            </div>
          </Reveal>
          
          <div>
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.q}
                answer={faq.a}
                isOpen={openFAQ === i}
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <div style={{ 
              background: 'var(--bg-card)', 
              border: '1px solid var(--border)', 
              borderRadius: 24, 
              padding: 'clamp(40px,8vw,60px)'
            }}>
              <Rocket size={48} style={{ color: '#00d4ff', marginBottom: 20 }} />
              <h2 style={{ fontSize: 'clamp(1.3rem,5vw,2rem)', fontWeight: 800, marginBottom: 12, color: 'var(--text-1)' }}>
                Ready to Transform Your Trading?
              </h2>
              <p style={{ color: 'var(--text-2)', marginBottom: 32 }}>
                Join 500,000+ traders who trust CryptoTrack for their market data
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/auth?tab=register" className="btn btn-primary btn-lg">
                  Start Free Trial <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="btn btn-secondary btn-lg">
                  Contact Sales
                </Link>
              </div>
              <p style={{ fontSize: 'clamp(0.7rem,3.5vw,0.75rem)', color: 'var(--text-3)', marginTop: 24 }}>
                No credit card required • Free forever plan available • Cancel anytime
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .feature-category-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        
        @media (max-width: 768px) {
          .feature-category-grid > div:first-child {
            text-align: center;
          }
          
          .feature-category-grid > div:first-child div {
            align-items: center !important;
          }
        }
      `}</style>
    </PublicLayout>
  );
}