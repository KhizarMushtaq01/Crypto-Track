// src/pages/CommunityPage.jsx
import { useRef, useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Users, MessageCircle, Heart, Share2, Award, TrendingUp,
  Zap, Shield, Star, Crown, Calendar, Clock, BookOpen,
  Video, MapPin, Coffee, Globe, Mail, ChevronRight, Search, Filter, Plus,
  ThumbsUp, MessageSquare, UserPlus, Activity, BadgeCheck
} from 'lucide-react';
import { FaDiscord, FaTwitter, FaGithub } from 'react-icons/fa';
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

// Community stats
const communityStats = [
  { value: '150K+', label: 'Active Members', icon: Users },
  { value: '25K+', label: 'Daily Posts', icon: MessageCircle },
  { value: '500+', label: 'Weekly Events', icon: Calendar },
  { value: '45', label: 'Countries', icon: Globe },
];

// Featured discussions
const discussions = [
  {
    id: 1,
    title: 'Best strategies for DeFi yield farming in 2024',
    author: 'CryptoMaster',
    avatar: 'CM',
    role: 'Expert Trader',
    badge: 'Top Contributor',
    comments: 47,
    likes: 234,
    tags: ['DeFi', 'Yield Farming', 'Strategy'],
    time: '2 hours ago',
    pinned: true
  },
  {
    id: 2,
    title: 'Bitcoin halving: What to expect and how to prepare',
    author: 'BlockchainBen',
    avatar: 'BB',
    role: 'Analyst',
    badge: 'Verified',
    comments: 89,
    likes: 567,
    tags: ['Bitcoin', 'Halving', 'Analysis'],
    time: '5 hours ago',
    pinned: false
  },
  {
    id: 3,
    title: 'New to crypto? Start here - Complete beginners guide',
    author: 'CryptoWizard',
    avatar: 'CW',
    role: 'Community Manager',
    badge: 'Staff',
    comments: 156,
    likes: 892,
    tags: ['Beginner', 'Guide', 'Education'],
    time: '1 day ago',
    pinned: true
  }
];

// Upcoming events
const events = [
  {
    id: 1,
    title: 'Crypto Trading Workshop',
    type: 'Webinar',
    date: 'Jan 25, 2024',
    time: '3:00 PM EST',
    attendees: 234,
    speaker: 'Alex Chen',
    image: '🎯'
  },
  {
    id: 2,
    title: 'DeFi Deep Dive: Layer 2 Solutions',
    type: 'Live Session',
    date: 'Jan 28, 2024',
    time: '1:00 PM EST',
    attendees: 567,
    speaker: 'Sarah Johnson',
    image: '🔷'
  },
  {
    id: 3,
    title: 'Community AMA with Core Team',
    type: 'AMA',
    date: 'Feb 1, 2024',
    time: '11:00 AM EST',
    attendees: 892,
    speaker: 'Marcus Williams',
    image: '💬'
  }
];

// Top contributors
const contributors = [
  { name: 'CryptoMaster', avatar: 'CM', posts: 1234, likes: 5678, badge: 'Legend', level: 99 },
  { name: 'BlockchainBen', avatar: 'BB', posts: 987, likes: 4321, badge: 'Expert', level: 87 },
  { name: 'DeFiQueen', avatar: 'DQ', posts: 876, likes: 3987, badge: 'Elite', level: 82 },
  { name: 'TechTrader', avatar: 'TT', posts: 765, likes: 3456, badge: 'Veteran', level: 76 },
];

// Badge component
function Badge({ type }) {
  const badgeStyles = {
    'Top Contributor': { icon: Award, color: '#ffd700', bg: 'rgba(255,215,0,0.1)' },
    'Verified': { icon: BadgeCheck, color: '#00d4ff', bg: 'rgba(0,212,255,0.1)' },
    'Staff': { icon: Shield, color: '#ff4757', bg: 'rgba(255,71,87,0.1)' },
    'Legend': { icon: Crown, color: '#ffd700', bg: 'rgba(255,215,0,0.1)' },
    'Expert': { icon: Star, color: '#00ff88', bg: 'rgba(0,255,136,0.1)' },
    'Elite': { icon: Zap, color: '#7b2ff7', bg: 'rgba(123,47,247,0.1)' },
    'Veteran': { icon: Shield, color: '#ffa500', bg: 'rgba(255,165,0,0.1)' },
  };
  
  const style = badgeStyles[type] || badgeStyles['Verified'];
  const Icon = style.icon;
  
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '2px 8px',
      borderRadius: 12,
      background: style.bg,
      color: style.color,
      fontSize: 10,
      fontWeight: 600
    }}>
      <Icon size={10} />
      {type}
    </span>
  );
}

export default function CommunityPage() {
  const navigate = useNavigate();
  const { tab = 'discussions' } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(tab);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 768);
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    navigate(`/community/${tabName}`);
  };
  
  const tabs = [
    { id: 'discussions', label: 'Discussions', icon: MessageCircle },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'contributors', label: 'Top Contributors', icon: Award },
  ];
  
  const isMobile = windowWidth < 768;
  
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        padding: '60px 0 40px',
        background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(123,47,247,0.04) 100%)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container" style={{ textAlign: 'center', padding: '0 20px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Users size={28} style={{ color: 'var(--cyan)' }} />
              <span className="badge badge-cyan">Join the Conversation</span>
            </div>
            
            <h1 style={{ 
              fontSize: 'clamp(1.8rem,5vw,3.5rem)', 
              fontWeight: 900, 
              marginBottom: 16,
              background: 'var(--grad-main)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Community Hub
            </h1>
            
            <p style={{ fontSize: 'clamp(0.9rem,4vw,1.2rem)', color: 'var(--text-2)', maxWidth: 600, margin: '0 auto' }}>
              Connect with traders, share insights, and grow together in our vibrant community
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Stats Strip */}
      <section style={{ 
        padding: '40px 0', 
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container" style={{ padding: '0 20px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: `repeat(auto-fit, minmax(${isMobile ? '150px' : '200px'}, 1fr))`, 
            gap: 24
          }}>
            {communityStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div style={{ textAlign: 'center' }}>
                    <Icon size={28} style={{ color: 'var(--cyan)', marginBottom: 8 }} />
                    <div style={{ 
                      fontSize: 'clamp(1.3rem,5vw,2rem)', 
                      fontWeight: 900,
                      background: 'var(--grad-main)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: 'clamp(0.7rem,3vw,0.8125rem)', color: 'var(--text-3)' }}>{stat.label}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Tabs Navigation */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ padding: '0 20px' }}>
          <div style={{ 
            display: 'flex', 
            gap: 8,
            overflowX: 'auto',
            scrollbarWidth: 'thin',
            padding: '0 0 1px'
          }}>
            {tabs.map(tabItem => {
              const Icon = tabItem.icon;
              return (
                <button
                  key={tabItem.id}
                  onClick={() => handleTabChange(tabItem.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 20px',
                    background: activeTab === tabItem.id ? 'var(--bg-card)' : 'transparent',
                    border: activeTab === tabItem.id ? '1px solid var(--border)' : '1px solid transparent',
                    borderBottom: activeTab === tabItem.id ? '2px solid var(--cyan)' : 'none',
                    borderRadius: '8px 8px 0 0',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Icon size={18} color={activeTab === tabItem.id ? 'var(--cyan)' : 'var(--text-2)'} />
                  <span style={{ fontWeight: activeTab === tabItem.id ? 600 : 400 }}>
                    {tabItem.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Content Area */}
      <section className="section" style={{ padding: '40px 0' }}>
        <div className="container" style={{ padding: '0 20px' }}>
          {/* Search Bar */}
          {activeTab === 'discussions' && (
            <div style={{ marginBottom: 32, maxWidth: 500 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '4px 16px'
              }}>
                <Search size={18} style={{ color: 'var(--text-3)' }} />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '12px 12px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-1)',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>
            </div>
          )}
          
          <AnimatePresence mode="wait">
            {/* Discussions Tab */}
            {activeTab === 'discussions' && (
              <motion.div
                key="discussions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
                  <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Plus size={16} /> New Discussion
                  </button>
                </div>
                
                {discussions.map((discussion, i) => (
                  <Reveal key={discussion.id} delay={i * 0.1}>
                    <div className="card card-hover" style={{ padding: 24, marginBottom: 16 }}>
                      {discussion.pinned && (
                        <div style={{ 
                          marginBottom: 12, 
                          display: 'inline-flex',
                          padding: '2px 8px',
                          background: 'rgba(0,212,255,0.1)',
                          borderRadius: 12,
                          fontSize: 10,
                          color: 'var(--cyan)'
                        }}>
                          📌 Pinned
                        </div>
                      )}
                      
                      <div style={{ 
                        display: 'flex', 
                        flexDirection: isMobile ? 'column' : 'row',
                        gap: isMobile ? 16 : 0,
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: 'clamp(0.95rem,4vw,1.2rem)', fontWeight: 700, marginBottom: 8 }}>
                            {discussion.title}
                          </h3>
                          
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                            {discussion.tags.map(tag => (
                              <span key={tag} style={{
                                padding: '2px 8px',
                                background: 'rgba(0,212,255,0.08)',
                                borderRadius: 12,
                                fontSize: 11,
                                color: 'var(--cyan)'
                              }}>
                                #{tag}
                              </span>
                            ))}
                          </div>
                          
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginBottom: 12 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{
                                width: 32,
                                height: 32,
                                borderRadius: '50%',
                                background: 'var(--grad-main)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 12,
                                fontWeight: 700
                              }}>
                                {discussion.avatar}
                              </div>
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 600 }}>{discussion.author}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{discussion.role}</div>
                              </div>
                            </div>
                            <Badge type={discussion.badge} />
                            <span style={{ fontSize: 12, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 4 }}>
                              <Clock size={12} /> {discussion.time}
                            </span>
                          </div>
                        </div>
                        
                        <div style={{ 
                          display: 'flex', 
                          gap: 16,
                          alignItems: 'center',
                          paddingLeft: isMobile ? 0 : 16,
                          borderLeft: isMobile ? 'none' : '1px solid var(--border)',
                          marginTop: isMobile ? 12 : 0
                        }}>
                          <div style={{ textAlign: 'center' }}>
                            <MessageCircle size={16} style={{ color: 'var(--text-3)', marginBottom: 4 }} />
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{discussion.comments}</div>
                          </div>
                          <div style={{ textAlign: 'center' }}>
                            <Heart size={16} style={{ color: 'var(--text-3)', marginBottom: 4 }} />
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{discussion.likes}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
                
                {/* Load More Button */}
                <div style={{ textAlign: 'center', marginTop: 32 }}>
                  <button className="btn btn-secondary">
                    Load More Discussions <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Events Tab */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: `repeat(auto-fit, minmax(${isMobile ? '280px' : '300px'}, 1fr))`, 
                  gap: 24
                }}>
                  {events.map((event, i) => (
                    <Reveal key={event.id} delay={i * 0.1}>
                      <div className="card card-hover" style={{ padding: 24 }}>
                        <div style={{
                          fontSize: 48,
                          marginBottom: 16,
                          textAlign: 'center'
                        }}>
                          {event.image}
                        </div>
                        
                        <div style={{ 
                          display: 'inline-block',
                          padding: '2px 12px',
                          background: 'rgba(0,212,255,0.1)',
                          borderRadius: 12,
                          fontSize: 11,
                          color: 'var(--cyan)',
                          marginBottom: 12
                        }}>
                          {event.type}
                        </div>
                        
                        <h3 style={{ fontSize: 'clamp(0.95rem,4vw,1.1rem)', fontWeight: 700, marginBottom: 12 }}>
                          {event.title}
                        </h3>
                        
                        <div style={{ marginBottom: 16 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 13 }}>
                            <Calendar size={14} style={{ color: 'var(--cyan)' }} />
                            <span>{event.date} at {event.time}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                            <Users size={14} style={{ color: 'var(--cyan)' }} />
                            <span>{event.attendees} attending</span>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', gap: 12, flexDirection: isMobile ? 'column' : 'row' }}>
                          <button className="btn btn-primary" style={{ flex: 1 }}>
                            Register
                          </button>
                          <button className="btn btn-secondary" style={{ flex: 1 }}>
                            Details
                          </button>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* Contributors Tab */}
            {activeTab === 'contributors' && (
              <motion.div
                key="contributors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: `repeat(auto-fit, minmax(${isMobile ? '260px' : '280px'}, 1fr))`, 
                  gap: 24
                }}>
                  {contributors.map((contributor, i) => (
                    <Reveal key={contributor.name} delay={i * 0.1}>
                      <div className="card card-hover" style={{ padding: 24, textAlign: 'center' }}>
                        <div style={{
                          width: 80,
                          height: 80,
                          borderRadius: '50%',
                          background: 'var(--grad-main)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 28,
                          fontWeight: 700,
                          margin: '0 auto 16px'
                        }}>
                          {contributor.avatar}
                        </div>
                        
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>
                          {contributor.name}
                        </h3>
                        
                        <Badge type={contributor.badge} />
                        
                        <div style={{ 
                          marginTop: 16,
                          paddingTop: 16,
                          borderTop: '1px solid var(--border)',
                          display: 'flex',
                          justifyContent: 'space-around'
                        }}>
                          <div>
                            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>Posts</div>
                            <div style={{ fontSize: 18, fontWeight: 700 }}>{contributor.posts}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>Likes</div>
                            <div style={{ fontSize: 18, fontWeight: 700 }}>{contributor.likes}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>Level</div>
                            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--cyan)' }}>{contributor.level}</div>
                          </div>
                        </div>
                        
                        <button className="btn btn-secondary" style={{ marginTop: 16, width: '100%' }}>
                          Follow <UserPlus size={14} />
                        </button>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      
      {/* Join Community CTA */}
      <section className="section" style={{ background: 'var(--bg-secondary)', padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', padding: '0 20px' }}>
          <Reveal>
            <div style={{ 
              background: 'var(--bg-card)', 
              border: '1px solid var(--border)', 
              borderRadius: 24, 
              padding: 'clamp(32px,6vw,56px)'
            }}>
              <Users size={48} style={{ color: 'var(--cyan)', marginBottom: 20 }} />
              <h2 style={{ fontSize: 'clamp(1.4rem,5vw,2rem)', fontWeight: 800, marginBottom: 12 }}>
                Join Our Growing Community
              </h2>
              <p style={{ color: 'var(--text-2)', marginBottom: 32 }}>
                Be part of 150,000+ traders sharing knowledge and growing together
              </p>
              
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: 12, 
                justifyContent: 'center',
                flexDirection: isMobile ? 'column' : 'row'
              }}>
                <button className="btn btn-primary btn-lg" style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                  Join Discord <FaDiscord size={16} />
                </button>
                <button className="btn btn-secondary btn-lg" style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                  Follow on Twitter <FaTwitter size={16} />
                </button>
                <button className="btn btn-secondary btn-lg" style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                  GitHub <FaGithub size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}