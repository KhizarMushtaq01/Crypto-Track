import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, Star, Trash2, X, TrendingUp, TrendingDown, Search } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import Sparkline from '../components/charts/Sparkline';
import { watchlistAPI, cryptoAPI, stockAPI } from '../services/api';
import { formatPrice, formatPercent } from '../utils/format';
import toast from 'react-hot-toast';

function AddItemModal({ list, onClose, onDone, cryptos, stocks }) {
  const [type, setType] = useState('crypto');
  const [q, setQ] = useState('');
  const pool = type === 'crypto' ? cryptos : stocks;
  const results = q.length > 1
    ? pool.filter(a => a.name?.toLowerCase().includes(q.toLowerCase()) || (a.symbol || a.id)?.toLowerCase().includes(q.toLowerCase())).slice(0, 8)
    : [];
  const inList = sym => list.items?.some(i => i.symbol.toLowerCase() === sym.toLowerCase());

  const add = async asset => {
    const sym = (asset.symbol || asset.id).toUpperCase();
    if (inList(sym)) return;
    try {
      await watchlistAPI.addItem(list._id, { symbol: sym, name: asset.name, type });
      onDone(); toast.success(`Added ${sym}`);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }}
        className="modal" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '22px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Add to {list.name}</h3>
          <button onClick={onClose} className="btn btn-ghost btn-icon"><X size={16} /></button>
        </div>
        <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Type tabs */}
          <div style={{ display: 'flex', gap: 8, padding: 4, borderRadius: 11, background: 'rgba(255,255,255,0.04)' }}>
            {['crypto', 'stock'].map(t => (
              <button key={t} type="button" onClick={() => { setType(t); setQ(''); }}
                style={{ flex: 1, padding: '8px 0', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', textTransform: 'capitalize',
                  background: type === t ? 'var(--grad-main)' : 'none', color: type === t ? '#fff' : 'var(--text-2)' }}>
                {t}
              </button>
            ))}
          </div>
          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', pointerEvents: 'none' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder={`Search ${type}s…`} value={q} onChange={e => setQ(e.target.value)} autoFocus />
          </div>
          {/* Results */}
          <div style={{ maxHeight: 300, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {q.length < 2
              ? <p style={{ textAlign: 'center', padding: '24px 0', fontSize: 13.5, color: 'var(--text-3)' }}>Type to search…</p>
              : results.length === 0
              ? <p style={{ textAlign: 'center', padding: '24px 0', fontSize: 13.5, color: 'var(--text-3)' }}>No results for "{q}"</p>
              : results.map(a => {
                  const sym = (a.symbol || a.id).toUpperCase();
                  const already = inList(sym);
                  return (
                    <div key={sym} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                      {(a.image || a.logo) && <img src={a.image || a.logo} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} onError={e => e.target.style.display = 'none'} />}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{a.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase' }}>{sym}</div>
                      </div>
                      <div style={{ marginRight: 8, fontFamily: 'JetBrains Mono,monospace', fontSize: 13, color: 'var(--text-2)' }}>
                        {formatPrice(a.current_price || a.price)}
                      </div>
                      <button onClick={() => add(a)} disabled={already}
                        className={already ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm'}
                        style={{ flexShrink: 0, opacity: already ? 0.5 : 1 }}>
                        {already ? '✓ Added' : 'Add'}
                      </button>
                    </div>
                  );
                })
            }
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function WatchlistPage() {
  const qc = useQueryClient();
  const [activeId, setActiveId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [createLoading, setCreateLoading] = useState(false);

  const { data: lists = [], isLoading } = useQuery({ queryKey: ['watchlists'], queryFn: () => watchlistAPI.getAll().then(r => r.data) });
  const { data: cryptos = [] } = useQuery({ queryKey: ['cryptos-wl'], queryFn: () => cryptoAPI.getMarkets({ limit: 100 }).then(r => r.data), refetchInterval: 30000 });
  const { data: stocks = [] } = useQuery({ queryKey: ['stocks-wl'], queryFn: () => stockAPI.getMarkets().then(r => r.data) });

  const selected = lists.find(w => w._id === activeId) || lists[0];
  const cMap = Object.fromEntries(cryptos.map(c => [c.symbol.toLowerCase(), c]));
  const sMap = Object.fromEntries(stocks.map(s => [s.symbol.toLowerCase(), s]));

  const getMarket = item => item.type === 'crypto' ? cMap[item.symbol.toLowerCase()] : sMap[item.symbol.toLowerCase()];

  const refresh = () => qc.invalidateQueries(['watchlists']);

  const createList = async () => {
    if (!newName.trim()) return;
    setCreateLoading(true);
    try { await watchlistAPI.create({ name: newName }); refresh(); setShowCreate(false); setNewName(''); toast.success('Watchlist created!'); }
    catch (_) { toast.error('Failed'); }
    setCreateLoading(false);
  };

  const deleteList = async id => {
    if (!confirm('Delete this watchlist?')) return;
    try { await watchlistAPI.delete(id); refresh(); setActiveId(null); toast.success('Deleted'); }
    catch (_) { toast.error('Failed'); }
  };

  const removeItem = async sym => {
    if (!selected) return;
    try { await watchlistAPI.removeItem(selected._id, sym); refresh(); toast.success('Removed'); }
    catch (_) { toast.error('Failed'); }
  };

  return (
    <MainLayout>
      <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>Watchlists</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-3)' }}>Track your favourite assets in real-time</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm"><Plus size={14} /> New List</button>
        </div>

        {/* List tabs */}
        {lists.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {lists.map(w => (
              <div key={w._id} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                <button onClick={() => setActiveId(w._id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: w.isDefault ? 10 : '10px 0 0 10px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', border: 'none', transition: 'all .2s',
                    background: selected?._id === w._id ? 'var(--grad-main)' : 'rgba(255,255,255,0.06)',
                    color: selected?._id === w._id ? '#fff' : 'var(--text-2)' }}>
                  <Star size={12} fill={selected?._id === w._id ? '#fff' : 'none'} />
                  {w.name}
                  <span style={{ fontSize: 11, opacity: 0.7 }}>({w.items?.length || 0})</span>
                </button>
                {!w.isDefault && (
                  <button onClick={() => deleteList(w._id)}
                    style={{ padding: '8px 10px', borderRadius: '0 10px 10px 0', fontSize: 12, cursor: 'pointer', border: 'none', background: selected?._id === w._id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.04)', color: 'var(--text-3)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}>
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Table or empty */}
        {isLoading ? (
          <div className="skeleton" style={{ height: 240, borderRadius: 14 }} />
        ) : !selected ? (
          <div className="card" style={{ padding: '64px 24px', textAlign: 'center' }}>
            <Star size={48} style={{ opacity: .18, margin: '0 auto 14px' }} />
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No Watchlists Yet</h3>
            <p style={{ color: 'var(--text-3)', fontSize: 13.5, marginBottom: 20 }}>Create a watchlist to track your favourite assets.</p>
            <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-sm" style={{ margin: '0 auto' }}><Plus size={14} /> Create Watchlist</button>
          </div>
        ) : (
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', borderBottom: '1px solid var(--border)' }}>
              <div>
                <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{selected.name}</h2>
                <p style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>{selected.items?.length || 0} assets</p>
              </div>
              <button onClick={() => setShowAdd(true)} className="btn btn-primary btn-sm"><Plus size={14} /> Add Asset</button>
            </div>

            {selected.items?.length === 0 ? (
              <div style={{ padding: '56px 24px', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-3)', fontSize: 13.5, marginBottom: 16 }}>This watchlist is empty. Add some assets to track.</p>
                <button onClick={() => setShowAdd(true)} className="btn btn-primary btn-sm" style={{ margin: '0 auto' }}><Plus size={14} /> Add Asset</button>
              </div>
            ) : (
              <div className="scroll-x">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Asset</th>
                      <th>Type</th>
                      <th style={{ textAlign: 'right' }}>Price</th>
                      <th style={{ textAlign: 'right' }}>24h Change</th>
                      <th style={{ textAlign: 'center' }}>7d Chart</th>
                      <th>Added</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected.items.map(item => {
                      const mkt = getMarket(item);
                      const change = mkt?.price_change_percentage_24h ?? mkt?.changePercent ?? 0;
                      const price = mkt?.current_price ?? mkt?.price ?? 0;
                      const up = change >= 0;
                      return (
                        <tr key={item.symbol}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              {mkt?.image && <img src={mkt.image} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} />}
                              {mkt?.logo && <img src={mkt.logo} alt="" style={{ width: 28, height: 28, borderRadius: '50%', background: '#fff', padding: 2, objectFit: 'contain' }} onError={e => e.target.style.display = 'none'} />}
                              {!mkt?.image && !mkt?.logo && (
                                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--grad-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff' }}>
                                  {item.symbol[0]}
                                </div>
                              )}
                              <div>
                                <Link to={item.type === 'crypto' ? `/crypto/${item.symbol.toLowerCase()}` : '#'}
                                  style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-1)', textDecoration: 'none' }}
                                  onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                                  onMouseLeave={e => e.target.style.color = 'var(--text-1)'}>
                                  {item.name}
                                </Link>
                                <div style={{ fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase' }}>{item.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td><span className={`badge ${item.type === 'crypto' ? 'badge-cyan' : 'badge-purple'}`} style={{ fontSize: 11 }}>{item.type}</span></td>
                          <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, fontSize: 13.5 }}>{price > 0 ? formatPrice(price) : '—'}</td>
                          <td style={{ textAlign: 'right' }}>
                            {mkt ? (
                              <span className={`badge ${up ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 11.5 }}>
                                {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                                {formatPercent(change)}
                              </span>
                            ) : '—'}
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            {mkt?.sparkline_in_7d?.price && <Sparkline data={mkt.sparkline_in_7d.price} positive={up} width={80} height={32} />}
                          </td>
                          <td style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{new Date(item.addedAt).toLocaleDateString()}</td>
                          <td>
                            <button onClick={() => removeItem(item.symbol)} className="btn btn-ghost btn-icon btn-sm"
                              style={{ color: 'var(--text-3)' }}
                              onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}>
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create modal */}
      {showCreate && (
        <div className="modal-backdrop" onClick={() => setShowCreate(false)}>
          <div className="modal" style={{ maxWidth: 360 }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '22px 24px' }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Create Watchlist</h3>
              <input className="input" placeholder="My Watchlist" value={newName} onChange={e => setNewName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && createList()} autoFocus style={{ marginBottom: 14 }} />
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setShowCreate(false)} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button onClick={createList} disabled={createLoading} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Create</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add item modal */}
      {showAdd && selected && (
        <AddItemModal list={selected} onClose={() => setShowAdd(false)} onDone={refresh} cryptos={cryptos} stocks={stocks} />
      )}
    </MainLayout>
  );
}
