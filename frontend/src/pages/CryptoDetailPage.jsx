import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, TrendingUp, TrendingDown, Star, Bell, ExternalLink, Globe, X } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import PriceChart from '../components/charts/PriceChart';
import { cryptoAPI, watchlistAPI, alertAPI } from '../services/api';
import { formatPrice, formatPercent, formatMarketCap, formatNumber } from '../utils/format';
import toast from 'react-hot-toast';

export default function CryptoDetailPage() {
  const { id } = useParams();
  const qc = useQueryClient();
  const [alertModal, setAlertModal] = useState(false);
  const [alertForm, setAlertForm] = useState({ condition:'above', targetValue:'' });

  const { data: coin, isLoading } = useQuery({
    queryKey: ['coin', id],
    queryFn: () => cryptoAPI.getCoin(id).then(r => r.data),
    staleTime: 60000,
  });

  const { data: watchlists = [] } = useQuery({ queryKey:['watchlists'], queryFn:() => watchlistAPI.getAll().then(r=>r.data) });
  const defaultWL = watchlists.find(w=>w.isDefault) || watchlists[0];

  const handleWatch = async () => {
    if (!defaultWL || !coin) return;
    try {
      await watchlistAPI.addItem(defaultWL._id, { symbol:coin.symbol, name:coin.name, type:'crypto' });
      qc.invalidateQueries(['watchlists']); toast.success('Added to watchlist');
    } catch (err) { toast.error(err.response?.data?.error||'Failed'); }
  };

  const handleAlert = async () => {
    if (!alertForm.targetValue || !coin) return toast.error('Enter a target price');
    try {
      await alertAPI.create({
        symbol: coin.symbol.toUpperCase(), name: coin.name, type:'crypto',
        condition: alertForm.condition, targetValue: parseFloat(alertForm.targetValue),
        currentValue: coin.market_data?.current_price?.usd || 0,
        notifyVia:{ email:true, push:false },
      });
      toast.success('Alert created!'); setAlertModal(false); setAlertForm({ condition:'above', targetValue:'' });
    } catch (err) { toast.error(err.response?.data?.error||'Failed'); }
  };

  if (isLoading) return (
    <MainLayout>
      <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
        <div className="skeleton" style={{ height:28, width:200, borderRadius:8 }}/>
        <div className="skeleton" style={{ height:120, borderRadius:14 }}/>
        <div className="skeleton" style={{ height:320, borderRadius:14 }}/>
      </div>
    </MainLayout>
  );

  if (!coin) return <MainLayout><div style={{ padding:40, textAlign:'center', color:'var(--text-3)' }}>Coin not found.</div></MainLayout>;

  const price   = coin.market_data?.current_price?.usd;
  const change  = coin.market_data?.price_change_percentage_24h;
  const up      = change >= 0;
  const watched = defaultWL?.items?.some(i => i.symbol.toLowerCase() === coin.symbol.toLowerCase());

  const mStats = [
    ['Market Cap',        formatMarketCap(coin.market_data?.market_cap?.usd)],
    ['24h Volume',        formatMarketCap(coin.market_data?.total_volume?.usd)],
    ['Circulating Supply',`${formatNumber(coin.market_data?.circulating_supply, true)} ${coin.symbol?.toUpperCase()}`],
    ['Total Supply',      coin.market_data?.total_supply ? `${formatNumber(coin.market_data.total_supply,true)} ${coin.symbol?.toUpperCase()}` : '∞'],
    ['All-Time High',     formatPrice(coin.market_data?.ath?.usd)],
    ['All-Time Low',      formatPrice(coin.market_data?.atl?.usd)],
    ['7d Change',         formatPercent(coin.market_data?.price_change_percentage_7d)],
    ['30d Change',        formatPercent(coin.market_data?.price_change_percentage_30d)],
    ['1y Change',         formatPercent(coin.market_data?.price_change_percentage_1y)],
  ];

  return (
    <MainLayout>
      <div style={{ display:'flex', flexDirection:'column', gap:20 }}>

        {/* Breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5 }}>
          <Link to="/crypto" style={{ display:'flex', alignItems:'center', gap:5, color:'var(--text-3)', textDecoration:'none' }}
            onMouseEnter={e=>e.currentTarget.style.color='var(--text-1)'}
            onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}>
            <ArrowLeft size={15}/> Markets
          </Link>
          <span style={{ color:'var(--border-hover)' }}>/</span>
          <span style={{ color:'var(--text-2)', fontWeight:600 }}>{coin.name}</span>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:20, alignItems:'start' }}>

          {/* Left */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

            {/* Header card */}
            <div className="card" style={{ padding:24 }}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:16, marginBottom:20 }}>
                <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                  <img src={coin.image?.large} alt={coin.name} style={{ width:52, height:52, borderRadius:'50%' }}/>
                  <div>
                    <h1 style={{ fontSize:'1.4rem', fontWeight:800, marginBottom:6 }}>{coin.name}</h1>
                    <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                      <span className="badge badge-cyan" style={{ fontSize:11 }}>{coin.symbol?.toUpperCase()}</span>
                      {coin.market_cap_rank && <span className="badge badge-purple" style={{ fontSize:11 }}>Rank #{coin.market_cap_rank}</span>}
                    </div>
                  </div>
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button onClick={() => setAlertModal(true)} className="btn btn-ghost btn-sm">
                    <Bell size={14}/> Alert
                  </button>
                  <button onClick={handleWatch}
                    className="btn btn-ghost btn-sm"
                    style={watched ? { color:'var(--gold)', borderColor:'rgba(247,195,42,0.3)' } : {}}>
                    <Star size={14} fill={watched?'var(--gold)':'none'}/> {watched ? 'Watching' : 'Watch'}
                  </button>
                </div>
              </div>

              <div style={{ display:'flex', flexWrap:'wrap', alignItems:'baseline', gap:16, marginBottom:20 }}>
                <span style={{ fontSize:'2.2rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace' }}>{formatPrice(price)}</span>
                <span style={{ fontSize:'1.1rem', fontWeight:700, color:up?'var(--green)':'var(--red)', display:'flex', alignItems:'center', gap:5 }}>
                  {up ? <TrendingUp size={18}/> : <TrendingDown size={18}/>}
                  {formatPercent(change)} (24h)
                </span>
              </div>

              {/* 24h range */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12 }}>
                {[
                  ['24h High', formatPrice(coin.market_data?.high_24h?.usd)],
                  ['24h Low',  formatPrice(coin.market_data?.low_24h?.usd)],
                  ['7d High',  formatPrice(coin.market_data?.ath?.usd)],
                  ['7d Low',   formatPrice(coin.market_data?.atl?.usd)],
                ].map(([l,v])=>(
                  <div key={l} style={{ padding:'12px 14px', borderRadius:10, background:'rgba(255,255,255,0.025)', border:'1px solid var(--border)' }}>
                    <div style={{ fontSize:11.5, color:'var(--text-3)', marginBottom:4 }}>{l}</div>
                    <div style={{ fontFamily:'JetBrains Mono,monospace', fontWeight:600, fontSize:13 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="card" style={{ padding:22 }}>
              <h2 style={{ fontSize:'1rem', fontWeight:700, marginBottom:16 }}>Price Chart</h2>
              <PriceChart coinId={id}/>
            </div>

            {/* About */}
            {coin.description?.en && (
              <div className="card" style={{ padding:22 }}>
                <h2 style={{ fontSize:'1rem', fontWeight:700, marginBottom:12 }}>About {coin.name}</h2>
                <p style={{ fontSize:13.5, color:'var(--text-2)', lineHeight:1.8 }}
                  dangerouslySetInnerHTML={{ __html: coin.description.en.replace(/<a /g,'<a target="_blank" ').slice(0,800)+'…' }}/>
              </div>
            )}
          </div>

          {/* Right stats */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div className="card" style={{ padding:20 }}>
              <h3 style={{ fontSize:'0.9rem', fontWeight:700, marginBottom:14, paddingBottom:10, borderBottom:'1px solid var(--border)' }}>Market Statistics</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                {mStats.map(([label, value]) => (
                  <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:'1px solid rgba(255,255,255,0.03)' }}>
                    <span style={{ fontSize:13, color:'var(--text-3)' }}>{label}</span>
                    <span style={{ fontSize:13, fontWeight:600, fontFamily:'JetBrains Mono,monospace', textAlign:'right' }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            {(coin.links?.homepage?.[0] || coin.links?.subreddit_url || coin.links?.repos_url?.github?.[0]) && (
              <div className="card" style={{ padding:20 }}>
                <h3 style={{ fontSize:'0.9rem', fontWeight:700, marginBottom:14 }}>Links</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {coin.links?.homepage?.[0] && (
                    <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm" style={{ justifyContent:'flex-start', width:'100%' }}>
                      <Globe size={13}/> Website <ExternalLink size={11} style={{ marginLeft:'auto' }}/>
                    </a>
                  )}
                  {coin.links?.subreddit_url && (
                    <a href={coin.links.subreddit_url} target="_blank" rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm" style={{ justifyContent:'flex-start', width:'100%' }}>
                      Reddit <ExternalLink size={11} style={{ marginLeft:'auto' }}/>
                    </a>
                  )}
                  {coin.links?.repos_url?.github?.[0] && (
                    <a href={coin.links.repos_url.github[0]} target="_blank" rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm" style={{ justifyContent:'flex-start', width:'100%' }}>
                      GitHub <ExternalLink size={11} style={{ marginLeft:'auto' }}/>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Alert modal */}
      {alertModal && (
        <div className="modal-backdrop" onClick={() => setAlertModal(false)}>
          <div className="modal" style={{ maxWidth:380 }} onClick={e=>e.stopPropagation()}>
            <div style={{ padding:'22px 24px' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                <h3 style={{ fontWeight:700 }}>Set Alert — {coin.name}</h3>
                <button onClick={() => setAlertModal(false)} className="btn btn-ghost btn-icon"><X size={16}/></button>
              </div>
              <p style={{ fontSize:13.5, color:'var(--text-2)', marginBottom:16 }}>
                Current: <strong style={{ fontFamily:'JetBrains Mono,monospace' }}>{formatPrice(price)}</strong>
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <div className="form-group">
                  <label className="form-label">Condition</label>
                  <select className="input" value={alertForm.condition} onChange={e=>setAlertForm(p=>({...p,condition:e.target.value}))}>
                    <option value="above">Price goes above</option>
                    <option value="below">Price goes below</option>
                    <option value="percent_change">% change exceeds</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Target {alertForm.condition==='percent_change'?'(%)':'(USD)'}</label>
                  <input type="number" className="input" placeholder={String(price)} step="any"
                    value={alertForm.targetValue} onChange={e=>setAlertForm(p=>({...p,targetValue:e.target.value}))}/>
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  <button onClick={()=>setAlertModal(false)} className="btn btn-ghost" style={{ flex:1, justifyContent:'center' }}>Cancel</button>
                  <button onClick={handleAlert} className="btn btn-primary" style={{ flex:1, justifyContent:'center' }}>
                    <Bell size={14}/> Create Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`@media(max-width:1000px){ .detail-grid{grid-template-columns:1fr !important;} }`}</style>
    </MainLayout>
  );
}
