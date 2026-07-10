// src/pages/StatusPage.jsx
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  CheckCircle, XCircle, AlertCircle, Clock, Activity, Server,
  Database, Globe, Shield, Zap, TrendingUp, BarChart3,
  Cpu, Wifi, HardDrive, RefreshCw, ChevronRight, Calendar,
  Users, MessageCircle, ExternalLink, FileText, Bell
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

// System components status data
const systemComponents = [
  { name: 'API Gateway', status: 'operational', uptime: '99.99%', latency: '45ms', icon: Server },
  { name: 'WebSocket Engine', status: 'operational', uptime: '99.97%', latency: '28ms', icon: Wifi },
  { name: 'Database Cluster', status: 'operational', uptime: '99.99%', latency: '12ms', icon: Database },
  { name: 'Cache Layer', status: 'operational', uptime: '100%', latency: '3ms', icon: HardDrive },
  { name: 'Price Feed', status: 'operational', uptime: '99.95%', latency: '67ms', icon: TrendingUp },
  { name: 'Authentication', status: 'operational', uptime: '99.99%', latency: '89ms', icon: Shield },
  { name: 'WebSocket Streams', status: 'degraded', uptime: '99.87%', latency: '156ms', icon: Activity },
  { name: 'Notification Service', status: 'operational', uptime: '99.92%', latency: '234ms', icon: Bell },
];

// Historical incidents
const incidents = [
  {
    id: 1,
    title: 'API Latency Spike in European Region',
    status: 'resolved',
    date: '2024-01-15',
    duration: '47 minutes',
    description: 'Increased latency due to routing issues in EU data center. Resolved after rerouting traffic.',
    impact: 'minor'
  },
  {
    id: 2,
    title: 'WebSocket Connection Drops',
    status: 'resolved',
    date: '2024-01-10',
    duration: '23 minutes',
    description: 'Intermittent WebSocket disconnections affecting real-time price updates.',
    impact: 'moderate'
  },
  {
    id: 3,
    title: 'Price Feed Delay',
    status: 'investigating',
    date: '2024-01-18',
    duration: 'Ongoing',
    description: 'Minor delays in price updates from Asian exchanges. Monitoring situation.',
    impact: 'minor'
  }
];

// Uptime history data
const uptimeHistory = [
  { month: 'Sep', uptime: 99.99 },
  { month: 'Oct', uptime: 99.98 },
  { month: 'Nov', uptime: 99.99 },
  { month: 'Dec', uptime: 99.97 },
  { month: 'Jan', uptime: 99.95 },
  { month: 'Feb', uptime: 99.99 },
];

// Status badge component
function StatusBadge({ status }) {
  const statusConfig = {
    operational: { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', text: 'Operational', icon: CheckCircle },
    degraded: { color: '#ffa500', bg: 'rgba(255,165,0,0.1)', text: 'Degraded', icon: AlertCircle },
    down: { color: '#ff4757', bg: 'rgba(255,71,87,0.1)', text: 'Down', icon: XCircle },
    investigating: { color: '#ffa500', bg: 'rgba(255,165,0,0.1)', text: 'Investigating', icon: AlertCircle },
    resolved: { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', text: 'Resolved', icon: CheckCircle },
  };
  
  const config = statusConfig[status] || statusConfig.operational;
  const Icon = config.icon;
  
  return (
    <span style={{ 
      display: 'inline-flex', 
      alignItems: 'center', 
      gap: 6,
      padding: '4px 12px',
      borderRadius: 20,
      background: config.bg,
      color: config.color,
      fontSize: 12,
      fontWeight: 600,
    }}>
      <Icon size={12} />
      {config.text}
    </span>
  );
}

export default function StatusPage() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000);
    
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const overallStatus = systemComponents.every(c => c.status === 'operational') ? 'operational' : 
                       systemComponents.some(c => c.status === 'down') ? 'down' : 'degraded';

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        padding: '80px 0 60px',
        background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(123,47,247,0.05) 100%)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <Activity size={32} style={{ color: 'var(--cyan)' }} />
              <span className="badge badge-cyan">Live System Status</span>
            </div>
            
            <h1 style={{ 
              fontSize: 'clamp(2rem,5vw,3.5rem)', 
              fontWeight: 900, 
              marginBottom: 16,
              background: 'var(--grad-main)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Platform Status
            </h1>
            
            <p style={{ fontSize: 'clamp(1rem,4vw,1.2rem)', color: 'var(--text-2)', maxWidth: 600, margin: '0 auto 24px' }}>
              Real-time status of CryptoTrack services and infrastructure
            </p>
            
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 20,
              padding: '16px 24px',
              background: 'var(--bg-card)',
              borderRadius: 16,
              border: '1px solid var(--border)'
            }}>
              <div>
                <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 4 }}>Overall Status</div>
                <StatusBadge status={overallStatus} />
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              <div>
                <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 4 }}>Uptime (30d)</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--green)' }}>99.98%</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              <div>
                <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 4 }}>Last Updated</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
                  {lastUpdated.toLocaleTimeString()}
                  {autoRefresh && <span style={{ fontSize: 11, marginLeft: 8, color: 'var(--cyan)' }}>Auto-refresh</span>}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Components */}
      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 48 }}>
              System Components
            </h2>
          </Reveal>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: 20,
            maxWidth: 1000,
            margin: '0 auto'
          }}>
            {systemComponents.map((component, i) => {
              const Icon = component.icon;
              return (
                <Reveal key={component.name} delay={i * 0.05}>
                  <div className="card card-hover" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ 
                          width: 40, 
                          height: 40, 
                          borderRadius: 10, 
                          background: 'rgba(0,212,255,0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon size={20} style={{ color: 'var(--cyan)' }} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, marginBottom: 4 }}>{component.name}</div>
                          <StatusBadge status={component.status} />
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 2 }}>Uptime</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--green)' }}>{component.uptime}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 2 }}>Latency</div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>{component.latency}</div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Uptime History Chart */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <Reveal>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 48 }}>
              Uptime History
            </h2>
          </Reveal>
          
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-end',
              height: 200,
              gap: 16
            }}>
              {uptimeHistory.map((data, i) => (
                <Reveal key={data.month} delay={i * 0.05}>
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${data.uptime}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      style={{
                        height: `${data.uptime}%`,
                        maxHeight: 160,
                        minHeight: 40,
                        background: 'var(--grad-main)',
                        borderRadius: 8,
                        marginBottom: 8,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      whileHover={{ scale: 1.05 }}
                    />
                    <div style={{ fontSize: 13, color: 'var(--text-2)' }}>{data.month}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>{data.uptime}%</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Incident History */}
      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 48 }}>
              Incident History
            </h2>
          </Reveal>
          
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            {incidents.map((incident, i) => (
              <Reveal key={incident.id} delay={i * 0.1}>
                <div className="card" style={{ padding: 24, marginBottom: 16 }}>
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                    justifyContent: 'space-between',
                    alignItems: window.innerWidth < 768 ? 'flex-start' : 'center',
                    gap: window.innerWidth < 768 ? 12 : 0,
                    marginBottom: 12
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        background: incident.status === 'resolved' ? 'var(--green)' : 'var(--orange)'
                      }} />
                      <h3 style={{ fontSize: 'clamp(0.9rem,4vw,1rem)', fontWeight: 700 }}>{incident.title}</h3>
                    </div>
                    <StatusBadge status={incident.status} />
                  </div>
                  
                  <p style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 16 }}>{incident.description}</p>
                  
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 16,
                    fontSize: 12,
                    color: 'var(--text-3)'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={14} /> {incident.date}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={14} /> Duration: {incident.duration}
                    </span>
                    <span style={{ 
                      padding: '2px 8px', 
                      borderRadius: 12, 
                      background: incident.impact === 'minor' ? 'rgba(255,165,0,0.1)' : 'rgba(255,71,87,0.1)',
                      color: incident.impact === 'minor' ? '#ffa500' : '#ff4757'
                    }}>
                      {incident.impact.charAt(0).toUpperCase() + incident.impact.slice(1)} Impact
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <div style={{ padding: 'clamp(32px,6vw,48px)' }}>
              <Bell size={48} style={{ color: 'var(--cyan)', marginBottom: 20 }} />
              <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 800, marginBottom: 12 }}>
                Get Status Updates
              </h2>
              <p style={{ color: 'var(--text-2)', marginBottom: 24 }}>
                Subscribe to receive real-time notifications about system status changes
              </p>
              
              <div style={{ 
                display: 'flex', 
                flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                gap: 12,
                maxWidth: 500,
                margin: '0 auto'
              }}>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--text-1)',
                    fontSize: 14
                  }}
                />
                <button className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
                  Subscribe
                </button>
              </div>
              
              <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 16 }}>
                We'll only notify you about service incidents, never spam
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}