import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  CheckCircle, ArrowRight, Zap, Shield, Star, Crown,
  TrendingUp, Bell, PieChart, BarChart2, Newspaper,
  Users, Lock, Globe, Rocket, Sparkles, Trophy,
  CreditCard, Wallet, Gift, Infinity, Database,
  Cloud, Headphones, Code, Layers, Mail, MessageSquare,
  Clock, Calendar, Award, Target, Briefcase, LineChart,
  ChevronDown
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

/* ── Pricing Card Component ───────────────────────────────── */
function PricingCard({ name, price, period, description, features, popular, icon: Icon, buttonText, buttonLink, color }) {
  return (
    <Reveal delay={popular ? 0.1 : 0}>
      <motion.div 
        className={`card ${popular ? 'pricing-popular' : ''}`}
        style={{ 
          padding: 32, 
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: popular ? '2px solid var(--cyan)' : '1px solid var(--border)',
          transform: popular ? 'scale(1.02)' : 'scale(1)',
          transition: 'transform 0.3s ease'
        }}
        whileHover={{ y: -8, transition: { duration: 0.2 } }}
      >
        {popular && (
          <div style={{ 
            position: 'absolute', 
            top: -12, 
            left: '50%', 
            transform: 'translateX(-50%)',
            background: 'var(--grad-main)',
            padding: '4px 16px',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
            color: '#fff',
            whiteSpace: 'nowrap'
          }}>
            <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
            Most Popular
          </div>
        )}
        
        <div style={{ marginBottom: 24 }}>
          <div style={{ 
            width: 56, 
            height: 56, 
            borderRadius: 16, 
            background: `${color}12`, 
            border: `1px solid ${color}22`, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            marginBottom: 20 
          }}>
            <Icon size={28} color={color} />
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 8 }}>{name}</h3>
          <p style={{ fontSize: 'clamp(0.75rem,3.5vw,0.8125rem)', color: 'var(--text-3)', marginBottom: 16 }}>
            {description}
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
            <span style={{ fontSize: 'clamp(2rem,5vw,2.8rem)', fontWeight: 900, background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {price}
            </span>
            <span style={{ fontSize: 14, color: 'var(--text-3)' }}>{period}</span>
          </div>
          {price !== 'Custom' && (
            <p style={{ fontSize: 12, color: 'var(--text-3)' }}>
              {name === 'Free' ? 'Forever free' : 'Billed monthly'}
            </p>
          )}
        </div>
        
        <div style={{ flex: 1, marginBottom: 32 }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 12,
            marginBottom: 24
          }}>
            {features.map((feature, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle size={16} color="var(--green)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 'clamp(0.75rem,3.5vw,0.8125rem)', color: 'var(--text-2)' }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <Link 
          to={buttonLink} 
          className={`btn ${popular ? 'btn-primary' : 'btn-secondary'}`}
          style={{ width: '100%', justifyContent: 'center', padding: '12px 24px' }}
        >
          {buttonText} <ArrowRight size={16} />
        </Link>
      </motion.div>
    </Reveal>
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
        <h3 style={{ fontSize: 'clamp(0.95rem,4vw,1rem)', fontWeight: 600 }}>{question}</h3>
        <ChevronDown 
          size={20} 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
            flexShrink: 0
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

/* ── Feature Highlight Card ───────────────────────────────── */
function FeatureHighlight({ icon: Icon, title, description, color }) {
  return (
    <div style={{ textAlign: 'center', padding: 24 }}>
      <div style={{ 
        width: 64, 
        height: 64, 
        borderRadius: 20, 
        background: `${color}12`, 
        border: `1px solid ${color}22`, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        margin: '0 auto 16px' 
      }}>
        <Icon size={28} color={color} />
      </div>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 'clamp(0.7rem,3.5vw,0.8125rem)', color: 'var(--text-3)' }}>
        {description}
      </p>
    </div>
  );
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [openFAQ, setOpenFAQ] = useState(null);

  const plans = {
    monthly: {
      free: { price: '$0', period: '/month' },
      pro: { price: '$9', period: '/month' },
      enterprise: { price: '$49', period: '/month' }
    },
    yearly: {
      free: { price: '$0', period: '/year' },
      pro: { price: '$90', period: '/year', savings: 'Save 16%' },
      enterprise: { price: '$490', period: '/year', savings: 'Save 16%' }
    }
  };

  const faqs = [
    {
      q: "Can I switch plans later?",
      a: "Absolutely! You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately, and we'll prorate your billing."
    },
    {
      q: "Is there a free trial for Pro?",
      a: "Yes! All Pro plans come with a 14-day free trial. No credit card required to start, and you can cancel anytime during the trial period."
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and cryptocurrency payments (BTC, ETH, USDC) for annual plans."
    },
    {
      q: "Can I get a refund if I'm not satisfied?",
      a: "We offer a 30-day money-back guarantee for all paid plans. If you're not completely satisfied, contact our support team for a full refund."
    },
    {
      q: "Do you offer custom enterprise plans?",
      a: "Yes! Our Enterprise plan can be customized to your specific needs. Contact our sales team for a tailored quote including custom integrations, SLAs, and dedicated support."
    },
    {
      q: "Is there a team or organization plan?",
      a: "Enterprise plan includes team access for up to 10 members. For larger teams, contact us for volume pricing and additional features."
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
              <CreditCard size={28} style={{ color: 'var(--cyan)' }} />
              <span className="badge badge-cyan">Simple Pricing</span>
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
              Choose the Plan That's<br />Right for You
            </h1>
            
            <p style={{ fontSize: 'clamp(1rem,4vw,1.2rem)', color: 'var(--text-2)', maxWidth: 650, margin: '0 auto' }}>
              Start free, upgrade when you need more. No hidden fees, cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section style={{ padding: '40px 0 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 40 }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '10px 24px',
                borderRadius: 30,
                background: billingCycle === 'monthly' ? 'var(--grad-main)' : 'var(--bg-card)',
                border: billingCycle === 'monthly' ? 'none' : '1px solid var(--border)',
                color: billingCycle === 'monthly' ? '#fff' : 'var(--text-2)',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s ease'
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                padding: '10px 24px',
                borderRadius: 30,
                background: billingCycle === 'yearly' ? 'var(--grad-main)' : 'var(--bg-card)',
                border: billingCycle === 'yearly' ? 'none' : '1px solid var(--border)',
                color: billingCycle === 'yearly' ? '#fff' : 'var(--text-2)',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              Yearly
              <span style={{
                position: 'absolute',
                top: -8,
                right: -8,
                background: 'var(--green)',
                color: '#fff',
                fontSize: 10,
                padding: '2px 6px',
                borderRadius: 12,
                fontWeight: 700
              }}>
                Save 16%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: 32,
            maxWidth: 1200,
            margin: '0 auto'
          }}>
            <PricingCard
              name="Free"
              price={billingCycle === 'monthly' ? plans.monthly.free.price : plans.yearly.free.price}
              period={billingCycle === 'monthly' ? plans.monthly.free.period : plans.yearly.free.period}
              description="Perfect for getting started"
              icon={Zap}
              color="#00d4ff"
              features={[
                "5 Price Alerts",
                "1 Portfolio",
                "1 Watchlist",
                "Basic Charts",
                "News Feed",
                "Email Verification",
                "Community Support"
              ]}
              buttonText="Get Started"
              buttonLink="/register"
              popular={false}
            />
            
            <PricingCard
              name="Pro"
              price={billingCycle === 'monthly' ? plans.monthly.pro.price : plans.yearly.pro.price}
              period={billingCycle === 'monthly' ? plans.monthly.pro.period : plans.yearly.pro.period}
              description="For serious traders"
              icon={Crown}
              color="#7b2ff7"
              features={[
                "50 Price Alerts",
                "10 Portfolios",
                "Unlimited Watchlists",
                "Advanced Charts",
                "Priority Email Support",
                "API Access",
                "Export Data (CSV/JSON)",
                "Real-time WebSocket",
                "Advanced Technical Indicators",
                "Portfolio Analytics"
              ]}
              buttonText="Start Pro Trial"
              buttonLink="/register"
              popular={true}
            />
            
            <PricingCard
              name="Enterprise"
              price={billingCycle === 'monthly' ? plans.monthly.enterprise.price : plans.yearly.enterprise.price}
              period={billingCycle === 'monthly' ? plans.monthly.enterprise.period : plans.yearly.enterprise.period}
              description="For large organizations"
              icon={Shield}
              color="#00ff88"
              features={[
                "Unlimited Alerts",
                "Unlimited Portfolios",
                "Unlimited Watchlists",
                "Team Access (10 members)",
                "Custom Integrations",
                "Dedicated Support",
                "SLA Guarantee (99.99%)",
                "White Label Options",
                "Custom Reports",
                "Onboarding Training"
              ]}
              buttonText="Contact Sales"
              buttonLink="/contact"
              popular={false}
            />
          </div>
        </div>
      </section>

      {/* Money Back Guarantee Banner */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(123,47,247,0.05))',
            borderRadius: 16,
            padding: '20px 32px',
            textAlign: 'center',
            border: '1px solid rgba(0,212,255,0.1)'
          }}>
            <p style={{ color: 'var(--text-2)', fontSize: 'clamp(0.8rem,3.5vw,0.875rem)' }}>
              🎯 All paid plans come with a <strong style={{ color: 'var(--cyan)' }}>30-day money-back guarantee</strong> — no questions asked
            </p>
          </div>
        </div>
      </section>

      {/* Features Comparison Table */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p className="section-eyebrow">Compare Plans</p>
              <h2 className="section-title">Detailed Feature Comparison</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                See exactly what you get with each plan
              </p>
            </div>
          </Reveal>
          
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
                {[
                  { name: 'Real-time Prices', free: true, pro: true, enterprise: true },
                  { name: 'Price Alerts', free: '5', pro: '50', enterprise: 'Unlimited' },
                  { name: 'Portfolios', free: '1', pro: '10', enterprise: 'Unlimited' },
                  { name: 'Watchlists', free: '1', pro: 'Unlimited', enterprise: 'Unlimited' },
                  { name: 'Advanced Charts', free: false, pro: true, enterprise: true },
                  { name: 'Technical Indicators', free: 'Basic', pro: '50+', enterprise: '50+' },
                  { name: 'Historical Data Access', free: '30 days', pro: '5 years', enterprise: '10 years' },
                  { name: 'API Access', free: false, pro: '1000 req/min', enterprise: 'Unlimited' },
                  { name: 'Export Data', free: false, pro: 'CSV/JSON', enterprise: 'All formats' },
                  { name: 'WebSocket Streaming', free: false, pro: true, enterprise: true },
                  { name: 'Email Support', free: 'Community', pro: 'Priority', enterprise: 'Dedicated 24/7' },
                  { name: 'Team Access', free: false, pro: false, enterprise: '10 members' },
                  { name: 'Custom Integrations', free: false, pro: false, enterprise: true },
                  { name: 'SLA Guarantee', free: false, pro: false, enterprise: '99.99%' },
                  { name: 'White Label', free: false, pro: false, enterprise: true },
                ].map((feature, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '14px 12px', fontWeight: 500 }}>{feature.name}</td>
                    <td style={{ textAlign: 'center', padding: '14px 12px' }}>
                      {feature.free === true ? <CheckCircle size={18} color="var(--green)" /> : 
                       feature.free === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                       <span style={{ fontWeight: 600, fontSize: 'clamp(0.7rem,3.5vw,0.8125rem)' }}>{feature.free}</span>}
                    </td>
                    <td style={{ textAlign: 'center', padding: '14px 12px', background: 'rgba(0,212,255,0.02)' }}>
                      {feature.pro === true ? <CheckCircle size={18} color="var(--green)" /> : 
                       feature.pro === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                       <span style={{ fontWeight: 600, fontSize: 'clamp(0.7rem,3.5vw,0.8125rem)' }}>{feature.pro}</span>}
                    </td>
                    <td style={{ textAlign: 'center', padding: '14px 12px' }}>
                      {feature.enterprise === true ? <CheckCircle size={18} color="var(--green)" /> : 
                       feature.enterprise === false ? <span style={{ color: 'var(--text-3)' }}>—</span> : 
                       <span style={{ fontWeight: 600, fontSize: 'clamp(0.7rem,3.5vw,0.8125rem)' }}>{feature.enterprise}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 800, marginBottom: 16 }}>
                Everything You Need to Succeed
              </h2>
              <p style={{ color: 'var(--text-2)', maxWidth: 600, margin: '0 auto' }}>
                All plans include these essential features
              </p>
            </div>
          </Reveal>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: 24 
          }}>
            {[
              { icon: Shield, title: "Bank-Grade Security", desc: "AES-256 encryption, 2FA support", color: "#00d4ff" },
              { icon: Cloud, title: "Cloud Sync", desc: "Access your data anywhere, anytime", color: "#7b2ff7" },
              { icon: Database, title: "Data Backup", desc: "Automatic daily backups", color: "#00ff88" },
              { icon: Headphones, title: "Community Support", desc: "Active Discord community", color: "#ff8c00" },
              { icon: Globe, title: "Global Coverage", desc: "750+ exchanges worldwide", color: "#ff4757" },
              { icon: Rocket, title: "Regular Updates", desc: "New features every month", color: "#f7c32a" },
            ].map((feature, i) => (
              <Reveal key={feature.title} delay={i * 0.08}>
                <FeatureHighlight {...feature} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Users size={24} style={{ color: 'var(--cyan)' }} />
                <span className="badge badge-cyan">Trusted by 500K+ Traders</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.2rem)', fontWeight: 800, marginBottom: 16 }}>
                What Our Customers Say
              </h2>
            </div>
          </Reveal>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: 24,
            maxWidth: 1000,
            margin: '0 auto'
          }}>
            {[
              { name: "Alex Chen", role: "Pro Trader", text: "The Pro plan pays for itself many times over. The real-time alerts and advanced charts give me a serious edge in the market.", rating: 5 },
              { name: "Sarah Johnson", role: "Investment Analyst", text: "Enterprise support is outstanding. Our team of 8 relies on CryptoTrack daily for portfolio management and market analysis.", rating: 5 },
              { name: "Marcus Williams", role: "DeFi Enthusiast", text: "Started with Free, upgraded to Pro within a week. Best investment I've made for my trading infrastructure.", rating: 5 }
            ].map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={i * 0.1}>
                <div className="card" style={{ padding: 28 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <span key={j} style={{ fontSize: 16, color: 'var(--gold)' }}>★</span>
                    ))}
                  </div>
                  <p style={{ color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 20, fontStyle: 'italic' }}>
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div style={{ fontWeight: 700 }}>{testimonial.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{testimonial.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 800, marginBottom: 16 }}>
                Frequently Asked Questions
              </h2>
              <p style={{ color: 'var(--text-2)' }}>
                Have more questions? We're here to help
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
              background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(123,47,247,0.05))',
              border: '1px solid rgba(0,212,255,0.1)',
              borderRadius: 24, 
              padding: 'clamp(40px,8vw,60px)'
            }}>
              <Gift size={48} style={{ color: 'var(--cyan)', marginBottom: 20 }} />
              <h2 style={{ fontSize: 'clamp(1.3rem,5vw,2rem)', fontWeight: 800, marginBottom: 12 }}>
                Start Your 14-Day Free Trial Today
              </h2>
              <p style={{ color: 'var(--text-2)', marginBottom: 32 }}>
                No credit card required. Cancel anytime. Experience the full power of CryptoTrack Pro.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Start Free Trial <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="btn btn-secondary btn-lg">
                  Contact Sales
                </Link>
              </div>
              <p style={{ fontSize: 'clamp(0.7rem,3.5vw,0.75rem)', color: 'var(--text-3)', marginTop: 24 }}>
                • No commitment • Upgrade or downgrade anytime • 30-day money-back guarantee on paid plans
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}