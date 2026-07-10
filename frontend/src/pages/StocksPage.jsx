import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Search, TrendingUp, TrendingDown, Star, ChevronUp, ChevronDown } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import PriceTicker from '../components/shared/PriceTicker';
import Sparkline from '../components/charts/Sparkline';
import { stockAPI, watchlistAPI } from '../services/api';
import { formatPrice, formatPercent, formatMarketCap } from '../utils/format';
import toast from 'react-hot-toast';

export default function StocksPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState('');
  const [sortKey, setSortKey] = useState('marketCap');
  const [sortDir, setSortDir] = useState('desc');

  const { data: stocks = [], isLoading } = useQuery({
    queryKey: ['stocks'],
    queryFn: () => stockAPI.getMarkets({ limit: 20 }).then(r => r.data),
    refetchInterval: 60000,
  });

  const { data: sectors = [] } = useQuery({
    queryKey: ['sectors'],
    queryFn: () => stockAPI.getSectors().then(r => r.data),
  });

  const { data: watchlists = [] } = useQuery({
    queryKey: ['watchlists'],
    queryFn: () => watchlistAPI.getAll().then(r => r.data),
  });

  const defaultWL = watchlists.find(w => w.isDefault) || watchlists[0];
  const watchedSymbols = new Set(defaultWL?.items?.map(i => i.symbol.toLowerCase()) || []);

  const toggleWatch = async (e, stock) => {
    e.stopPropagation();
    if (!defaultWL) return toast.error('No watchlist found');
    try {
      if (watchedSymbols.has(stock.symbol.toLowerCase())) {
        await watchlistAPI.removeItem(defaultWL._id, stock.symbol);
        toast.success(`Removed ${stock.symbol}`);
      } else {
        await watchlistAPI.addItem(defaultWL._id, { symbol: stock.symbol, name: stock.name, type: 'stock' });
        toast.success(`Added ${stock.symbol} to watchlist`);
      }
      qc.invalidateQueries(['watchlists']);
    } catch (_) { toast.error('Failed'); }
  };

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const gainers = [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 4);
  const losers  = [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 4);

  const filtered = stocks
    .filter(s =>
      (s.name.toLowerCase().includes(search.toLowerCase()) ||
       s.symbol.toLowerCase().includes(search.toLowerCase())) &&
      (!sector || s.sector === sector)
    )
    .sort((a, b) => {
      const va = a[sortKey] ?? 0, vb = b[sortKey] ?? 0;
      return sortDir === 'asc' ? va - vb : vb - va;
    });

  const SortTh = ({ col, children, align = 'left' }) => (
    <th onClick={() => handleSort(col)} style={{ cursor: 'pointer', userSelect: 'none', textAlign: align }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        {children}
        {sortKey === col
          ? (sortDir === 'asc' ? <ChevronUp size={12} color="var(--cyan)" /> : <ChevronDown size={12} color="var(--cyan)" />)
          : <ChevronUp size={12} style={{ opacity: 0.25 }} />}
      </span>
    </th>
  );

  return (
    <MainLayout>
      <PriceTicker />

      <div style={{ paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>Stock Markets</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-3)' }}>US equity market data • {stocks.length} stocks</p>
        </div>

        {/* Gainers / Losers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { title: 'Top Gainers', items: gainers, icon: TrendingUp, color: 'var(--green)' },
            { title: 'Top Losers',  items: losers,  icon: TrendingDown, color: 'var(--red)' },
          ].map(({ title, items, icon: Icon, color }) => (
            <div key={title} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <Icon size={17} color={color} />
                <h3 style={{ fontWeight: 700, fontSize: '0.9rem' }}>{title}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {items.map(s => (
                  <div key={s.symbol} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {s.logo && <img src={s.logo} alt="" style={{ width: 26, height: 26, borderRadius: '50%', background: '#fff', padding: 2, objectFit: 'contain' }} onError={e => e.target.style.display='none'} />}
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{s.symbol}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-3)', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, fontSize: 13 }}>{formatPrice(s.price)}</div>
                      <span className={`badge ${s.changePercent >= 0 ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 11 }}>
                        {formatPercent(s.changePercent)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1', minWidth: 220 }}>
            <Search size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', pointerEvents: 'none' }} />
            <input type="text" placeholder="Search by name or ticker…" value={search}
              onChange={e => setSearch(e.target.value)} className="input" style={{ paddingLeft: 38 }} />
          </div>
          <select value={sector} onChange={e => setSector(e.target.value)}
            className="input" style={{ width: 200 }}>
            <option value="">All Sectors</option>
            {sectors.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="card scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company</th>
                <SortTh col="price" align="right">Price</SortTh>
                <SortTh col="change" align="right">Change</SortTh>
                <SortTh col="changePercent" align="right">% Change</SortTh>
                <SortTh col="volume" align="right">Volume</SortTh>
                <SortTh col="marketCap" align="right">Market Cap</SortTh>
                <th>Sector</th>
                <th style={{ textAlign: 'center' }}>30d</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i}>{Array.from({ length: 10 }).map((_, j) => <td key={j}><div className="skeleton" style={{ height: 14, width: 70 }} /></td>)}</tr>
                  ))
                : filtered.map(s => {
                    const up = s.changePercent >= 0;
                    const watched = watchedSymbols.has(s.symbol.toLowerCase());
                    return (
                      <tr key={s.symbol}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                            {s.logo && <img src={s.logo} alt="" style={{ width: 24, height: 24, borderRadius: '50%', background: '#fff', padding: 2, objectFit: 'contain' }} onError={e => e.target.style.display='none'} />}
                            <span style={{ fontWeight: 700, fontSize: 13.5 }}>{s.symbol}</span>
                          </div>
                        </td>
                        <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-2)', fontSize: 13 }}>{s.name}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontWeight: 700, fontSize: 13.5 }}>{formatPrice(s.price)}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontSize: 13, fontWeight: 600, color: up ? 'var(--green)' : 'var(--red)' }}>
                          {up ? '+' : ''}{s.change?.toFixed(2)}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className={`badge ${up ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 11.5 }}>
                            {formatPercent(s.changePercent)}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontSize: 12.5, color: 'var(--text-3)' }}>{formatMarketCap(s.volume)}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontSize: 12.5, color: 'var(--text-2)' }}>{formatMarketCap(s.marketCap)}</td>
                        <td><span className="badge badge-purple" style={{ fontSize: 11 }}>{s.sector}</span></td>
                        <td style={{ textAlign: 'center' }}>
                          {s.sparkline && <Sparkline data={s.sparkline} positive={up} width={70} height={28} />}
                        </td>
                        <td onClick={e => toggleWatch(e, s)} style={{ cursor: 'pointer' }}>
                          <Star size={15}
                            fill={watched ? 'var(--gold)' : 'none'}
                            color={watched ? 'var(--gold)' : 'var(--text-3)'}
                            style={{ transition: 'all .2s' }} />
                        </td>
                      </tr>
                    );
                  })
              }
            </tbody>
          </table>

          {!isLoading && filtered.length === 0 && (
            <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-3)' }}>
              No stocks match your search or filter.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
