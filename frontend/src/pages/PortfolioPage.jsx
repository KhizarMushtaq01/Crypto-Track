import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon, BarChart2, Trash2 } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import { portfolioAPI, cryptoAPI } from '../services/api';
import { formatPrice, formatPercent, formatMarketCap } from '../utils/format';
import toast from 'react-hot-toast';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#00d4ff','#7b2ff7','#00ff88','#ff8c00','#ff4757','#f7c32a','#627eea','#14b8a6','#e879f9','#fb7185'];

function AddTxModal({ portfolio, onClose, onDone }) {
  const [form, setForm] = useState({ symbol:'', name:'', assetType:'crypto', transactionType:'buy', quantity:'', price:'', fee:'0', date: new Date().toISOString().slice(0,10), notes:'', exchange:'' });
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const handle = async e => {
    e.preventDefault();
    if (!form.symbol || !form.name || !form.quantity || !form.price) return toast.error('Fill all required fields');
    setLoading(true);
    try {
      await portfolioAPI.addTransaction(portfolio._id, { ...form, quantity: parseFloat(form.quantity), price: parseFloat(form.price), fee: parseFloat(form.fee||0) });
      toast.success('Transaction added!'); onDone(); onClose();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    setLoading(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }}
        className="modal" style={{ maxWidth:480 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding:'22px 24px 0', display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
          <h3 style={{ fontSize:'1.05rem', fontWeight:700 }}>Add Transaction</h3>
          <button onClick={onClose} className="btn btn-ghost btn-icon"><X size={16}/></button>
        </div>
        <form onSubmit={handle} style={{ padding:'0 24px 24px', display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            {[['symbol','Symbol *','BTC'],['name','Name *','Bitcoin']].map(([k,l,ph]) => (
              <div key={k} className="form-group">
                <label className="form-label">{l}</label>
                <input className="input" placeholder={ph} value={form[k]} onChange={set(k)}
                  style={k==='symbol'?{ textTransform:'uppercase' }:{}}/>
              </div>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div className="form-group">
              <label className="form-label">Asset Type</label>
              <select className="input" value={form.assetType} onChange={set('assetType')}>
                <option value="crypto">Crypto</option>
                <option value="stock">Stock</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="input" value={form.transactionType} onChange={set('transactionType')}>
                <option value="buy">Buy</option>
                <option value="sell">Sell</option>
              </select>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            {[['quantity','Quantity *','0.5'],['price','Price (USD) *','67000']].map(([k,l,ph]) => (
              <div key={k} className="form-group">
                <label className="form-label">{l}</label>
                <input type="number" className="input" placeholder={ph} step="any" value={form[k]} onChange={set(k)}/>
              </div>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div className="form-group">
              <label className="form-label">Fee (USD)</label>
              <input type="number" className="input" placeholder="0" step="any" value={form.fee} onChange={set('fee')}/>
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="input" value={form.date} onChange={set('date')}/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Exchange (optional)</label>
            <input className="input" placeholder="Binance, Coinbase…" value={form.exchange} onChange={set('exchange')}/>
          </div>
          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <textarea className="input" rows={2} placeholder="Any notes…" value={form.notes} onChange={set('notes')}/>
          </div>
          <div style={{ display:'flex', gap:10, paddingTop:2 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex:1, justifyContent:'center' }}>Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex:1, justifyContent:'center' }}>
              {loading ? <div style={{ width:15,height:15,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite' }}/> : 'Add Transaction'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function PortfolioPage() {
  const qc = useQueryClient();
  const [activeId, setActiveId] = useState(null);
  const [showTx, setShowTx] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');

  const { data: portfolios = [], isLoading } = useQuery({ queryKey:['portfolios'], queryFn:() => portfolioAPI.getAll().then(r=>r.data) });
  const { data: cryptos = [] } = useQuery({ queryKey:['cryptos-port'], queryFn:() => cryptoAPI.getMarkets({ limit:100 }).then(r=>r.data), refetchInterval:60000 });

  const priceMap = Object.fromEntries(cryptos.map(c => [c.symbol.toLowerCase(), c.current_price]));
  const selected = portfolios.find(p => p._id === activeId) || portfolios[0];

  const curVal = h => (priceMap[h.symbol.toLowerCase()] || 0) * h.quantity;
  const pnl    = h => { const cv = curVal(h); return { val: cv - h.totalInvested, pct: h.totalInvested > 0 ? (cv - h.totalInvested)/h.totalInvested*100 : 0 }; };

  const totalCur = selected?.holdings?.reduce((s,h) => s + curVal(h), 0) || 0;
  const totalInv = selected?.totalInvested || 0;
  const totalPnL = totalCur - totalInv;
  const totalPct = totalInv > 0 ? totalPnL/totalInv*100 : 0;

  const pieData = (selected?.holdings || [])
    .filter(h => curVal(h) > 0)
    .map(h => ({ name:h.symbol, value:curVal(h) }))
    .sort((a,b)=>b.value-a.value);

  const createPort = async () => {
    if (!newName.trim()) return;
    try {
      const { data } = await portfolioAPI.create({ name:newName });
      qc.invalidateQueries(['portfolios']); setActiveId(data._id); setShowCreate(false); setNewName('');
      toast.success('Portfolio created!');
    } catch (_) { toast.error('Failed'); }
  };

  const deletePort = async id => {
    if (!confirm('Delete portfolio?')) return;
    try { await portfolioAPI.delete(id); qc.invalidateQueries(['portfolios']); setActiveId(null); toast.success('Deleted'); }
    catch (_) { toast.error('Failed'); }
  };

  return (
    <MainLayout>
      <div style={{ paddingTop:8, display:'flex', flexDirection:'column', gap:24 }}>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <h1 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:4 }}>Portfolio</h1>
            <p style={{ fontSize:13.5, color:'var(--text-3)' }}>Track your investments and P&amp;L</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm"><Plus size={14}/> New Portfolio</button>
        </div>

        {/* Portfolio tabs */}
        {portfolios.length > 0 && (
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {portfolios.map(p => (
              <div key={p._id} style={{ display:'flex', alignItems:'center', gap:0 }}>
                <button onClick={() => setActiveId(p._id)}
                  style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 14px', borderRadius: p.isDefault?10:'10px 0 0 10px', fontSize:13.5, fontWeight:600, cursor:'pointer', border:'none', transition:'all .2s',
                    background: selected?._id===p._id ? 'var(--grad-main)' : 'rgba(255,255,255,0.06)',
                    color: selected?._id===p._id ? '#fff' : 'var(--text-2)' }}>
                  <BarChart2 size={13}/> {p.name}
                </button>
                {!p.isDefault && (
                  <button onClick={() => deletePort(p._id)}
                    style={{ padding:'8px 10px', borderRadius:'0 10px 10px 0', fontSize:12, cursor:'pointer', border:'none', background: selected?._id===p._id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.04)', color:'var(--text-3)' }}
                    onMouseEnter={e=>e.currentTarget.style.color='var(--red)'}
                    onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}>
                    <X size={12}/>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {isLoading ? (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12 }}>
              {Array.from({length:4}).map((_,i)=><div key={i} className="skeleton" style={{ height:88, borderRadius:12 }}/>)}
            </div>
            <div className="skeleton" style={{ height:280, borderRadius:14 }}/>
          </div>
        ) : !selected ? (
          <div className="card" style={{ padding:'64px 24px', textAlign:'center' }}>
            <PieIcon size={48} style={{ opacity:.18, margin:'0 auto 14px' }}/>
            <h3 style={{ fontWeight:700, marginBottom:8 }}>No Portfolios Yet</h3>
            <p style={{ color:'var(--text-3)', fontSize:13.5, marginBottom:20 }}>Create your first portfolio to start tracking investments.</p>
            <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm" style={{ margin:'0 auto' }}><Plus size={14}/> Create Portfolio</button>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid-4">
              {[
                { label:'Current Value', value:formatPrice(totalCur,'USD',2), color:'var(--cyan)',   icon:DollarSign },
                { label:'Total Invested', value:formatPrice(totalInv,'USD',2), color:'var(--purple)', icon:PieIcon },
                { label:'Total P&L',  value:`${totalPnL>=0?'+':''}${formatPrice(Math.abs(totalPnL),'USD',2)}`, color:totalPnL>=0?'var(--green)':'var(--red)', icon:totalPnL>=0?TrendingUp:TrendingDown },
                { label:'Return',     value:formatPercent(totalPct),           color:totalPct>=0?'var(--green)':'var(--red)', icon:BarChart2 },
              ].map(({ label, value, color, icon:Icon }) => (
                <div key={label} className="stat-card">
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                    <div style={{ width:38, height:38, borderRadius:11, background:`${color}12`, border:`1px solid ${color}22`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Icon size={18} color={color}/>
                    </div>
                    <span style={{ fontSize:12.5, color:'var(--text-3)', fontWeight:500 }}>{label}</span>
                  </div>
                  <div style={{ fontSize:'1.4rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace', color }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Holdings + Pie */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:20, alignItems:'start' }}>
              {/* Holdings table */}
              <div className="card">
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 20px', borderBottom:'1px solid var(--border)' }}>
                  <h2 style={{ fontSize:'1rem', fontWeight:700 }}>Holdings ({selected.holdings?.length || 0})</h2>
                  <button onClick={() => setShowTx(true)} className="btn btn-primary btn-sm"><Plus size={14}/> Add Transaction</button>
                </div>
                {!selected.holdings?.length ? (
                  <div style={{ padding:'48px 24px', textAlign:'center' }}>
                    <p style={{ color:'var(--text-3)', fontSize:13.5, marginBottom:16 }}>No holdings yet. Add your first transaction.</p>
                    <button onClick={() => setShowTx(true)} className="btn btn-primary btn-sm" style={{ margin:'0 auto' }}><Plus size={14}/> Add Transaction</button>
                  </div>
                ) : (
                  <div className="scroll-x">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Asset</th>
                          <th style={{ textAlign:'right' }}>Qty</th>
                          <th style={{ textAlign:'right' }}>Avg Buy</th>
                          <th style={{ textAlign:'right' }}>Current</th>
                          <th style={{ textAlign:'right' }}>Value</th>
                          <th style={{ textAlign:'right' }}>P&amp;L</th>
                          <th>Allocation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selected.holdings.map(h => {
                          const cv = curVal(h), p = pnl(h), pct = totalCur > 0 ? cv/totalCur*100 : 0;
                          const curPx = priceMap[h.symbol.toLowerCase()];
                          return (
                            <tr key={h.symbol}>
                              <td>
                                <div style={{ fontWeight:600, fontSize:13.5 }}>{h.name}</div>
                                <div style={{ fontSize:11.5, color:'var(--text-3)', textTransform:'uppercase' }}>{h.symbol}</div>
                              </td>
                              <td style={{ textAlign:'right', fontFamily:'JetBrains Mono,monospace', fontSize:13 }}>{h.quantity?.toFixed(6)}</td>
                              <td style={{ textAlign:'right', fontFamily:'JetBrains Mono,monospace', fontSize:13 }}>{formatPrice(h.averageBuyPrice)}</td>
                              <td style={{ textAlign:'right', fontFamily:'JetBrains Mono,monospace', fontSize:13 }}>{curPx ? formatPrice(curPx) : '—'}</td>
                              <td style={{ textAlign:'right', fontFamily:'JetBrains Mono,monospace', fontWeight:700, fontSize:13.5 }}>{formatPrice(cv,'USD',2)}</td>
                              <td style={{ textAlign:'right' }}>
                                <div style={{ fontSize:13, fontWeight:700, fontFamily:'JetBrains Mono,monospace', color:p.val>=0?'var(--green)':'var(--red)' }}>
                                  {p.val>=0?'+':''}{formatPrice(p.val,'USD',2)}
                                </div>
                                <div style={{ fontSize:11.5, color:p.pct>=0?'var(--green)':'var(--red)' }}>{formatPercent(p.pct)}</div>
                              </td>
                              <td style={{ minWidth:100 }}>
                                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                                  <div className="progress" style={{ flex:1 }}>
                                    <div className="progress-fill" style={{ width:`${pct}%` }}/>
                                  </div>
                                  <span style={{ fontSize:11.5, fontFamily:'JetBrains Mono,monospace', color:'var(--text-3)', flexShrink:0 }}>{pct.toFixed(1)}%</span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Pie chart */}
              <div className="card" style={{ padding:22 }}>
                <h3 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:18 }}>Allocation</h3>
                {pieData.length > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={46} outerRadius={72} dataKey="value" paddingAngle={3}>
                          {pieData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                        </Pie>
                        <Tooltip formatter={v=>formatPrice(v,'USD',2)}
                          contentStyle={{ background:'#0f1520', border:'1px solid rgba(0,212,255,0.15)', borderRadius:10, color:'#e2e8f0', fontSize:13 }}/>
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display:'flex', flexDirection:'column', gap:7, marginTop:12 }}>
                      {pieData.slice(0,6).map((item,i) => {
                        const pct = totalCur>0 ? (item.value/totalCur*100).toFixed(1) : 0;
                        return (
                          <div key={item.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:13 }}>
                            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                              <div style={{ width:10, height:10, borderRadius:3, background:COLORS[i%COLORS.length], flexShrink:0 }}/>
                              <span style={{ fontWeight:600 }}>{item.name}</span>
                            </div>
                            <span style={{ fontFamily:'JetBrains Mono,monospace', color:'var(--text-3)', fontSize:12 }}>{pct}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign:'center', padding:'32px 0' }}>
                    <PieIcon size={36} style={{ opacity:.18, margin:'0 auto 10px' }}/>
                    <p style={{ color:'var(--text-3)', fontSize:13 }}>No data yet</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {showTx && selected && <AddTxModal portfolio={selected} onClose={()=>setShowTx(false)} onDone={()=>qc.invalidateQueries(['portfolios'])}/>}

      {showCreate && (
        <div className="modal-backdrop" onClick={()=>setShowCreate(false)}>
          <div className="modal" style={{ maxWidth:360 }} onClick={e=>e.stopPropagation()}>
            <div style={{ padding:'22px 24px' }}>
              <h3 style={{ fontWeight:700, marginBottom:16 }}>Create Portfolio</h3>
              <input className="input" placeholder="My Portfolio" value={newName} onChange={e=>setNewName(e.target.value)}
                onKeyDown={e=>e.key==='Enter'&&createPort()} autoFocus style={{ marginBottom:14 }}/>
              <div style={{ display:'flex', gap:10 }}>
                <button onClick={()=>setShowCreate(false)} className="btn btn-ghost" style={{ flex:1, justifyContent:'center' }}>Cancel</button>
                <button onClick={createPort} className="btn btn-primary" style={{ flex:1, justifyContent:'center' }}>Create</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @media(max-width:1000px){ .portfolio-grid{grid-template-columns:1fr !important;} }`}</style>
    </MainLayout>
  );
}
