import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Bell, BellOff, Trash2, X, Search, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import { alertAPI, cryptoAPI, stockAPI } from '../services/api';
import { formatPrice, formatPercent, timeAgo } from '../utils/format';
import toast from 'react-hot-toast';

const conditionLabel = { above: 'Price above', below: 'Price below', percent_change: '% change >', volume_spike: 'Volume spike' };

function CreateAlertModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ symbol:'', name:'', type:'crypto', condition:'above', targetValue:'', notifyEmail:true });
  const [search, setSearch] = useState('');
  const [picked, setPicked] = useState(null);
  const [loading, setLoading] = useState(false);
  const set = k => v => setForm(p => ({ ...p, [k]: v.target?.value ?? v }));

  const { data: cryptos = [] } = useQuery({ queryKey:['crypto-alert'], queryFn:() => cryptoAPI.getMarkets({ limit:100 }).then(r=>r.data) });
  const { data: stocks  = [] } = useQuery({ queryKey:['stocks-alert'], queryFn:() => stockAPI.getMarkets().then(r=>r.data) });

  const pool = form.type === 'crypto' ? cryptos : stocks;
  const results = search.length > 1 ? pool.filter(a => a.name?.toLowerCase().includes(search.toLowerCase()) || (a.symbol||a.id)?.toLowerCase().includes(search.toLowerCase())).slice(0,7) : [];

  const pickAsset = a => {
    const sym = (a.symbol||a.id).toUpperCase();
    setForm(p => ({ ...p, symbol: sym, name: a.name }));
    setPicked(a);
    setSearch(a.name);
  };

  const handleCreate = async e => {
    e.preventDefault();
    if (!form.symbol || !form.targetValue) return toast.error('Fill all required fields');
    setLoading(true);
    try {
      await alertAPI.create({ ...form, targetValue: parseFloat(form.targetValue), currentValue: picked ? (picked.current_price||picked.price||0) : 0, notifyVia:{ email:form.notifyEmail, push:false } });
      toast.success('Alert created!');
      onCreated(); onClose();
    } catch(err) { toast.error(err.response?.data?.error||'Failed'); }
    setLoading(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} transition={{ duration:.18 }}
        className="modal" style={{ maxWidth:460 }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'24px 24px 0', display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700 }}>Create Price Alert</h2>
          <button onClick={onClose} className="btn btn-ghost btn-icon"><X size={17}/></button>
        </div>
        <form onSubmit={handleCreate} style={{ padding:'0 24px 24px', display:'flex', flexDirection:'column', gap:16 }}>
          {/* Type tabs */}
          <div style={{ display:'flex', gap:8, padding:4, borderRadius:12, background:'rgba(255,255,255,0.04)' }}>
            {['crypto','stock'].map(t => (
              <button key={t} type="button" onClick={() => { set('type')(t); setSearch(''); setPicked(null); setForm(p=>({...p,type:t,symbol:'',name:''})); }}
                style={{ flex:1, padding:'8px 0', borderRadius:9, fontSize:13.5, fontWeight:600, cursor:'pointer', border:'none',
                  background: form.type===t ? 'var(--grad-main)' : 'none',
                  color: form.type===t ? '#fff' : 'var(--text-2)',
                  textTransform:'capitalize' }}>
                {t}
              </button>
            ))}
          </div>

          {/* Asset search */}
          <div className="form-group">
            <label className="form-label">Asset *</label>
            <div style={{ position:'relative' }}>
              <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-3)', pointerEvents:'none' }}/>
              <input className="input" style={{ paddingLeft:36 }} placeholder="Search…" value={search}
                onChange={e => { setSearch(e.target.value); setPicked(null); setForm(p=>({...p,symbol:'',name:''})); }} />
            </div>
            <AnimatePresence>
              {results.length > 0 && !picked && (
                <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                  style={{ position:'absolute', zIndex:20, width:'calc(100% - 48px)', background:'var(--bg-card)', border:'1px solid var(--border-hover)', borderRadius:12, boxShadow:'0 8px 32px rgba(0,0,0,0.5)', overflow:'hidden', marginTop:4 }}>
                  {results.map(a => (
                    <div key={a.id||a.symbol} onClick={() => pickAsset(a)}
                      style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', cursor:'pointer', borderBottom:'1px solid rgba(255,255,255,0.04)',
                        transition:'background .15s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.04)'}
                      onMouseLeave={e=>e.currentTarget.style.background='none'}>
                      {(a.image||a.logo) && <img src={a.image||a.logo} alt="" style={{ width:24, height:24, borderRadius:'50%' }} onError={e=>e.target.style.display='none'}/>}
                      <div>
                        <div style={{ fontSize:13.5, fontWeight:600 }}>{a.name}</div>
                        <div style={{ fontSize:11.5, color:'var(--text-3)', textTransform:'uppercase' }}>{a.symbol||a.id}</div>
                      </div>
                      <div style={{ marginLeft:'auto', fontFamily:'JetBrains Mono,monospace', fontSize:13, color:'var(--text-2)' }}>
                        {formatPrice(a.current_price||a.price)}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {picked && (
            <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 14px', borderRadius:12, background:'rgba(0,212,255,0.06)', border:'1px solid rgba(0,212,255,0.2)' }}>
              {(picked.image||picked.logo) && <img src={picked.image||picked.logo} alt="" style={{ width:30,height:30,borderRadius:'50%' }}/>}
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>{picked.name}</div>
                <div style={{ fontFamily:'JetBrains Mono,monospace', fontSize:13, color:'var(--cyan)' }}>
                  {formatPrice(picked.current_price||picked.price)}
                </div>
              </div>
              <CheckCircle size={16} color="var(--green)" style={{ marginLeft:'auto' }}/>
            </div>
          )}

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            <div className="form-group">
              <label className="form-label">Condition</label>
              <select className="input" value={form.condition} onChange={set('condition')}>
                <option value="above">Price goes above</option>
                <option value="below">Price goes below</option>
                <option value="percent_change">% change exceeds</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Target {form.condition==='percent_change'?'(%)':'(USD)'} *</label>
              <input type="number" className="input" step="any" placeholder={form.condition==='percent_change'?'5':'0.00'}
                value={form.targetValue} onChange={set('targetValue')} />
            </div>
          </div>

          <label style={{ display:'flex', alignItems:'center', gap:12, cursor:'pointer', fontSize:14, color:'var(--text-2)' }}>
            <input type="checkbox" checked={form.notifyEmail} onChange={e=>setForm(p=>({...p,notifyEmail:e.target.checked}))} style={{ width:16,height:16,accentColor:'var(--cyan)' }}/>
            Send email notification when triggered
          </label>

          <div style={{ display:'flex', gap:10, paddingTop:4 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex:1 }}>Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex:1 }}>
              {loading ? <div style={{ width:15,height:15,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite' }}/> : <><Bell size={14}/> Create Alert</>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function AlertsPage() {
  const qc = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('all');

  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ['alerts'],
    queryFn: () => alertAPI.getAll().then(r => r.data),
  });

  const handleDelete = async id => {
    try { await alertAPI.delete(id); qc.invalidateQueries(['alerts']); toast.success('Deleted'); }
    catch (_) { toast.error('Failed'); }
  };

  const handleToggle = async a => {
    try { await alertAPI.update(a._id, { isActive: !a.isActive }); qc.invalidateQueries(['alerts']); toast.success(a.isActive ? 'Paused' : 'Resumed'); }
    catch (_) { toast.error('Failed'); }
  };

  const FILTERS = [
    { k:'all',       l:'All',        count: alerts.length },
    { k:'active',    l:'Active',     count: alerts.filter(a=>a.isActive&&!a.isTriggered).length },
    { k:'triggered', l:'Triggered',  count: alerts.filter(a=>a.isTriggered).length },
    { k:'paused',    l:'Paused',     count: alerts.filter(a=>!a.isActive).length },
  ];

  const filtered = alerts.filter(a => {
    if (filter==='active')    return a.isActive && !a.isTriggered;
    if (filter==='triggered') return a.isTriggered;
    if (filter==='paused')    return !a.isActive;
    return true;
  });

  return (
    <MainLayout>
      <div style={{ paddingTop:8, display:'flex', flexDirection:'column', gap:24 }}>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <h1 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:4 }}>Price Alerts</h1>
            <p style={{ fontSize:13.5, color:'var(--text-3)' }}>Get notified by email when prices hit your targets</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm">
            <Plus size={15}/> New Alert
          </button>
        </div>

        {/* Stats */}
        <div className="grid-4">
          {[
            { label:'Total',     value:alerts.length,                              color:'var(--cyan)'   },
            { label:'Active',    value:alerts.filter(a=>a.isActive&&!a.isTriggered).length, color:'var(--green)'  },
            { label:'Triggered', value:alerts.filter(a=>a.isTriggered).length,    color:'var(--orange)' },
            { label:'Paused',    value:alerts.filter(a=>!a.isActive).length,      color:'var(--text-3)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding:'18px 20px', textAlign:'center' }}>
              <div style={{ fontSize:'1.8rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace', color:s.color, marginBottom:4 }}>{s.value}</div>
              <div style={{ fontSize:12.5, color:'var(--text-3)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="pill-row">
          {FILTERS.map(({ k, l, count }) => (
            <button key={k} onClick={() => setFilter(k)} className={`pill${filter===k?' active':''}`}>
              {l} <span style={{ opacity:0.7, fontSize:11 }}>({count})</span>
            </button>
          ))}
        </div>

        {/* Alert cards */}
        {isLoading
          ? Array.from({length:3}).map((_,i) => <div key={i} className="skeleton" style={{ height:88, borderRadius:14 }}/>)
          : filtered.length === 0
            ? (
              <div className="card" style={{ padding:'56px 24px', textAlign:'center' }}>
                <Bell size={44} style={{ opacity:.18, margin:'0 auto 14px' }}/>
                <h3 style={{ fontWeight:700, marginBottom:8 }}>No {filter !== 'all' ? filter : ''} alerts</h3>
                <p style={{ fontSize:13.5, color:'var(--text-3)', marginBottom:20 }}>
                  {filter === 'all' ? 'Create a price alert to get notified when markets move.' : 'Try a different filter.'}
                </p>
                {filter === 'all' && <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm" style={{ margin:'0 auto' }}><Plus size={14}/> Create Alert</button>}
              </div>
            )
            : (
              <AnimatePresence>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {filtered.map(a => (
                    <motion.div key={a._id} layout initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-12 }}
                      className="card" style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:16, opacity: a.isActive||a.isTriggered ? 1 : 0.6 }}>
                      <div style={{ width:40, height:40, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                        background: a.isTriggered ? 'rgba(0,255,136,0.1)' : 'rgba(0,212,255,0.1)',
                        border: a.isTriggered ? '1px solid rgba(0,255,136,0.25)' : '1px solid rgba(0,212,255,0.2)' }}>
                        {a.isTriggered ? <CheckCircle size={18} color="var(--green)"/> : <Bell size={18} color="var(--cyan)"/>}
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:4 }}>
                          <span style={{ fontWeight:700, fontSize:15 }}>{a.symbol}</span>
                          <span style={{ fontSize:13, color:'var(--text-3)' }}>{a.name}</span>
                          <span className={`badge ${a.type==='crypto'?'badge-cyan':'badge-purple'}`} style={{ fontSize:11 }}>{a.type}</span>
                          {a.isTriggered && <span className="badge badge-green" style={{ fontSize:11 }}>Triggered</span>}
                          {!a.isActive && !a.isTriggered && <span className="badge badge-muted" style={{ fontSize:11 }}>Paused</span>}
                        </div>
                        <p style={{ fontSize:13.5, color:'var(--text-2)', marginBottom:4 }}>
                          {conditionLabel[a.condition]}{' '}
                          <strong style={{ color:'var(--text-1)', fontFamily:'JetBrains Mono,monospace' }}>
                            {a.condition==='percent_change' ? `${a.targetValue}%` : formatPrice(a.targetValue)}
                          </strong>
                        </p>
                        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                          <span style={{ fontSize:12, color:'var(--text-3)', display:'flex', alignItems:'center', gap:4 }}>
                            <Clock size={11}/> {timeAgo(a.createdAt)}
                          </span>
                          {a.notifyVia?.email && <span style={{ fontSize:12, color:'var(--text-3)' }}>📧 Email</span>}
                        </div>
                      </div>
                      <div style={{ display:'flex', gap:6, flexShrink:0 }}>
                        <button onClick={() => handleToggle(a)} className="btn btn-ghost btn-icon btn-sm"
                          title={a.isActive ? 'Pause' : 'Resume'}
                          style={{ color: a.isActive ? 'var(--cyan)' : 'var(--text-3)' }}>
                          {a.isActive ? <Bell size={15}/> : <BellOff size={15}/>}
                        </button>
                        <button onClick={() => handleDelete(a._id)} className="btn btn-ghost btn-icon btn-sm"
                          style={{ color:'var(--text-3)' }}
                          onMouseEnter={e=>e.currentTarget.style.color='var(--red)'}
                          onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}>
                          <Trash2 size={15}/>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            )
        }
      </div>

      {showCreate && <CreateAlertModal onClose={() => setShowCreate(false)} onCreated={() => qc.invalidateQueries(['alerts'])}/>}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </MainLayout>
  );
}
