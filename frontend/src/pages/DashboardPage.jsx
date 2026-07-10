import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, DollarSign, Activity, Bell, Star, ArrowRight, Flame, BarChart2 } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import PriceTicker from '../components/shared/PriceTicker';
import Sparkline from '../components/charts/Sparkline';
import { cryptoAPI, portfolioAPI, alertAPI, watchlistAPI } from '../services/api';
import { formatPrice, formatPercent, formatMarketCap, timeAgo } from '../utils/format';
import useAuthStore from '../store/authStore';

const StatCard = ({ title, value, sub, icon: Icon, color, trend }) => (
  <div className="stat-card">
    <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
      <div style={{ width:42, height:42, borderRadius:12, background:`${color}12`, border:`1px solid ${color}22`, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <Icon size={20} color={color} />
      </div>
      {trend !== undefined && (
        <span style={{ fontSize:12, fontWeight:600, color: trend >= 0 ? 'var(--green)' : 'var(--red)' }}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend).toFixed(1)}%
        </span>
      )}
    </div>
    <div style={{ fontSize:'1.6rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace', marginBottom:3 }}>{value}</div>
    <div style={{ fontSize:12.5, color:'var(--text-3)', fontWeight:500 }}>{title}</div>
    {sub && <div style={{ fontSize:12, color:'var(--text-2)', marginTop:4 }}>{sub}</div>}
  </div>
);

export default function DashboardPage() {
  const { user } = useAuthStore();

  const { data: coins = [], isLoading: coinsLoading } = useQuery({
    queryKey: ['dashboard-coins'],
    queryFn: () => cryptoAPI.getMarkets({ limit: 20 }).then(r => r.data),
    refetchInterval: 30000,
  });
  const { data: global } = useQuery({ queryKey: ['global'], queryFn: () => cryptoAPI.getGlobal().then(r => r.data), refetchInterval: 60000 });
  const { data: trending } = useQuery({ queryKey: ['trending'], queryFn: () => cryptoAPI.getTrending().then(r => r.data) });
  const { data: portfolios = [] } = useQuery({ queryKey: ['portfolios'], queryFn: () => portfolioAPI.getAll().then(r => r.data) });
  const { data: alerts = [] } = useQuery({ queryKey: ['alerts'], queryFn: () => alertAPI.getAll().then(r => r.data) });
  const { data: watchlists = [] } = useQuery({ queryKey: ['watchlists'], queryFn: () => watchlistAPI.getAll().then(r => r.data) });

  const gd = global?.data;
  const totalWatchlistItems = watchlists.reduce((s, w) => s + (w.items?.length || 0), 0);
  const activeAlerts = alerts.filter(a => a.isActive);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <MainLayout>
      <PriceTicker />

      <div style={{ paddingTop:24, display:'flex', flexDirection:'column', gap:24 }}>

        {/* Greeting */}
        <div>
          <h1 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:4 }}>{greeting}, {user?.firstName}! 👋</h1>
          <p style={{ fontSize:13.5, color:'var(--text-3)' }}>Here's what's moving in the markets today.</p>
        </div>

        {/* Stats row */}
        <div className="grid-4">
          <StatCard title="Total Market Cap" icon={DollarSign} color="var(--cyan)"
            value={formatMarketCap(gd?.total_market_cap?.usd) || '—'} trend={gd?.market_cap_change_percentage_24h_usd} />
          <StatCard title="24h Volume" icon={Activity} color="var(--purple)"
            value={formatMarketCap(gd?.total_volume?.usd) || '—'} />
          <StatCard title="Active Alerts" icon={Bell} color="var(--orange)"
            value={String(activeAlerts.length)} sub={`${alerts.filter(a=>a.isTriggered).length} triggered`} />
          <StatCard title="Watchlisted" icon={Star} color="var(--green)"
            value={String(totalWatchlistItems)} sub={`across ${watchlists.length} list${watchlists.length !== 1?'s':''}`} />
        </div>

        {/* Main two-column */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:20 }}>

          {/* Top Coins table */}
          <div className="card">
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 20px', borderBottom:'1px solid var(--border)' }}>
              <h2 style={{ fontSize:'1rem', fontWeight:700 }}>Top Cryptocurrencies</h2>
              <Link to="/crypto" style={{ display:'flex', alignItems:'center', gap:5, fontSize:13, color:'var(--cyan)', fontWeight:600 }}>
                View all <ArrowRight size={13} />
              </Link>
            </div>
            <div className="scroll-x">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th><th>Name</th><th>Price</th><th>24h %</th><th style={{ width:90 }}>7d Chart</th>
                  </tr>
                </thead>
                <tbody>
                  {coinsLoading
                    ? Array.from({length:8}).map((_,i) => (
                        <tr key={i}>
                          {[40,120,80,60,90].map((w,j) => <td key={j}><div className="skeleton" style={{ height:14, width:w }}/></td>)}
                        </tr>
                      ))
                    : coins.slice(0,10).map((coin,i) => (
                        <tr key={coin.id} onClick={() => window.location.href=`/crypto/${coin.id}`}>
                          <td style={{ color:'var(--text-3)', fontSize:12 }}>{i+1}</td>
                          <td>
                            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                              <img src={coin.image} alt={coin.name} style={{ width:28, height:28, borderRadius:'50%' }} />
                              <div>
                                <div style={{ fontWeight:600, fontSize:13.5 }}>{coin.name}</div>
                                <div style={{ fontSize:11.5, color:'var(--text-3)', textTransform:'uppercase' }}>{coin.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ fontFamily:'JetBrains Mono,monospace', fontWeight:600, fontSize:13.5 }}>{formatPrice(coin.current_price)}</td>
                          <td>
                            <span className={`badge ${coin.price_change_percentage_24h>=0?'badge-green':'badge-red'}`} style={{ fontSize:12 }}>
                              {coin.price_change_percentage_24h>=0 ? <TrendingUp size={10}/> : <TrendingDown size={10}/>}
                              {formatPercent(coin.price_change_percentage_24h)}
                            </span>
                          </td>
                          <td>
                            <Sparkline data={coin.sparkline_in_7d?.price} positive={coin.price_change_percentage_24h>=0} width={88} height={34} />
                          </td>
                        </tr>
                      ))
                  }
                </tbody>
              </table>
            </div>
          </div>

          {/* Right sidebar column */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

            {/* Trending */}
            <div className="card" style={{ padding:20 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                <Flame size={17} color="var(--orange)" />
                <h3 style={{ fontWeight:700, fontSize:'0.95rem' }}>Trending</h3>
              </div>
              {trending?.coins?.slice(0,6).map((item,i) => (
                <div key={item.item.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 0', borderBottom:'1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ fontSize:11, color:'var(--text-3)', width:16, textAlign:'center' }}>{i+1}</span>
                  {item.item.thumb && <img src={item.item.thumb} alt="" style={{ width:22, height:22, borderRadius:'50%' }} />}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.item.name}</div>
                    <div style={{ fontSize:11, color:'var(--text-3)', textTransform:'uppercase' }}>{item.item.symbol}</div>
                  </div>
                  {item.item.market_cap_rank && <span style={{ fontSize:11, color:'var(--text-3)' }}>#{item.item.market_cap_rank}</span>}
                </div>
              )) || <p style={{ fontSize:13, color:'var(--text-3)' }}>Loading...</p>}
            </div>

            {/* Quick actions */}
            <div className="card" style={{ padding:20 }}>
              <h3 style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:14 }}>Quick Actions</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {[
                  { label:'Add to Watchlist',  href:'/watchlist', icon: Star,       color:'var(--cyan)'   },
                  { label:'Set Price Alert',   href:'/alerts',    icon: Bell,       color:'var(--orange)' },
                  { label:'View Portfolio',    href:'/portfolio', icon: TrendingUp, color:'var(--green)'  },
                  { label:'Browse Stocks',     href:'/stocks',    icon: BarChart2,  color:'var(--purple)' },
                ].map(({ label, href, icon:Icon, color }) => (
                  <Link key={href} to={href} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, background:'rgba(255,255,255,0.025)', border:'1px solid var(--border)', textDecoration:'none', fontSize:13.5, fontWeight:500, color:'var(--text-1)', transition:'all .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-hover)'; e.currentTarget.style.background='rgba(255,255,255,0.05)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='rgba(255,255,255,0.025)'; }}>
                    <Icon size={15} color={color} style={{ flexShrink:0 }} />
                    {label}
                    <ArrowRight size={13} style={{ marginLeft:'auto', color:'var(--text-3)' }} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Market Dominance */}
        {gd && (
          <div className="card" style={{ padding:20 }}>
            <h2 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:16 }}>Market Dominance & Stats</h2>
            <div className="grid-4">
              {[
                { label:'BTC Dominance',    value:(gd.bitcoin_dominance_percentage||0).toFixed(1)+'%', color:'var(--orange)' },
                { label:'ETH Dominance',    value:(gd.ethereum_dominance_percentage||0).toFixed(1)+'%', color:'#627eea' },
                { label:'Active Cryptos',   value:(gd.active_cryptocurrencies||0).toLocaleString(), color:'var(--cyan)' },
                { label:'Markets',          value:(gd.markets||0).toLocaleString(), color:'var(--purple)' },
              ].map(item => (
                <div key={item.label} style={{ textAlign:'center', padding:'16px 12px', background:'rgba(255,255,255,0.025)', borderRadius:12, border:'1px solid var(--border)' }}>
                  <div style={{ fontSize:'1.4rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace', color:item.color, marginBottom:4 }}>{item.value}</div>
                  <div style={{ fontSize:12, color:'var(--text-3)' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <style>{`@media(max-width:1100px){ .grid-layout-main { grid-template-columns:1fr !important; } } @media(max-width:768px){ .stat-card { padding:16px; } }`}</style>
    </MainLayout>
  );
}
