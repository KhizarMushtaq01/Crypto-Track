import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, TrendingDown, Star, ChevronUp, ChevronDown } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import PriceTicker from '../components/shared/PriceTicker';
import Sparkline from '../components/charts/Sparkline';
import { cryptoAPI, watchlistAPI } from '../services/api';
import { formatPrice, formatPercent, formatMarketCap } from '../utils/format';
import toast from 'react-hot-toast';

export default function CryptoPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('market_cap_rank');
  const [sortDir, setSortDir] = useState('asc');
  const [currency, setCurrency] = useState('usd');

  const { data: coins = [], isLoading } = useQuery({
    queryKey: ['crypto-markets', currency],
    queryFn: () => cryptoAPI.getMarkets({ limit: 100, currency }).then(r => r.data),
    refetchInterval: 30000,
  });

  const { data: watchlists = [] } = useQuery({
    queryKey: ['watchlists'],
    queryFn: () => watchlistAPI.getAll().then(r => r.data),
  });

  const defaultWL = watchlists.find(w => w.isDefault) || watchlists[0];
  const watchedSymbols = new Set(defaultWL?.items?.map(i => i.symbol.toLowerCase()) || []);

  const toggleWatch = async (e, coin) => {
    e.preventDefault(); e.stopPropagation();
    if (!defaultWL) return toast.error('No watchlist found');
    try {
      if (watchedSymbols.has(coin.symbol.toLowerCase())) {
        await watchlistAPI.removeItem(defaultWL._id, coin.symbol);
        toast.success(`Removed ${coin.symbol.toUpperCase()}`);
      } else {
        await watchlistAPI.addItem(defaultWL._id, { symbol: coin.symbol, name: coin.name, type: 'crypto' });
        toast.success(`Added ${coin.symbol.toUpperCase()} to watchlist`);
      }
      qc.invalidateQueries(['watchlists']);
    } catch (_) { toast.error('Failed to update watchlist'); }
  };

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const filtered = coins
    .filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return sortDir === 'asc' ? (va ?? 0) - (vb ?? 0) : (vb ?? 0) - (va ?? 0);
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
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>Cryptocurrency Markets</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-3)' }}>{coins.length} coins • prices update every 30s</p>
          </div>
          <select value={currency} onChange={e => setCurrency(e.target.value)}
            className="input" style={{ width: 100, padding: '9px 32px 9px 12px', fontSize: 13 }}>
            {['usd','eur','gbp','jpy','btc','eth'].map(c => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', maxWidth: 420 }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', pointerEvents: 'none' }} />
          <input type="text" placeholder="Search coin name or ticker…" value={search}
            onChange={e => setSearch(e.target.value)}
            className="input" style={{ paddingLeft: 42 }} />
        </div>

        {/* Table */}
        <div className="card scroll-x" style={{ overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <SortTh col="market_cap_rank">#</SortTh>
                <th>Coin</th>
                <SortTh col="current_price" align="right">Price</SortTh>
                <SortTh col="price_change_percentage_24h" align="right">24h</SortTh>
                <SortTh col="price_change_percentage_7d_in_currency" align="right">7d</SortTh>
                <SortTh col="market_cap" align="right">Market Cap</SortTh>
                <SortTh col="total_volume" align="right">Volume 24h</SortTh>
                <th style={{ textAlign: 'center' }}>7d Chart</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 15 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 9 }).map((_, j) => (
                        <td key={j}><div className="skeleton" style={{ height: 14, width: [24, 130, 80, 60, 60, 90, 90, 80, 20][j] }} /></td>
                      ))}
                    </tr>
                  ))
                : filtered.map(coin => {
                    const up24 = coin.price_change_percentage_24h >= 0;
                    const up7d = (coin.price_change_percentage_7d_in_currency ?? 0) >= 0;
                    const watched = watchedSymbols.has(coin.symbol.toLowerCase());
                    return (
                      <tr key={coin.id} onClick={() => window.location.href = `/crypto/${coin.id}`}>
                        <td style={{ color: 'var(--text-3)', fontSize: 12, fontWeight: 600 }}>{coin.market_cap_rank}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <img src={coin.image} alt={coin.name} style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0 }} />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{coin.name}</div>
                              <div style={{ fontSize: 11.5, color: 'var(--text-3)', textTransform: 'uppercase' }}>{coin.symbol}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, fontSize: 13.5 }}>
                          {formatPrice(coin.current_price)}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className={`badge ${up24 ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 11.5 }}>
                            {up24 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                            {formatPercent(coin.price_change_percentage_24h)}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right', fontSize: 13, fontWeight: 600, color: up7d ? 'var(--green)' : 'var(--red)' }}>
                          {formatPercent(coin.price_change_percentage_7d_in_currency)}
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontSize: 13, color: 'var(--text-2)' }}>
                          {formatMarketCap(coin.market_cap)}
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', fontSize: 13, color: 'var(--text-3)' }}>
                          {formatMarketCap(coin.total_volume)}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <Sparkline data={coin.sparkline_in_7d?.price} positive={up24} width={80} height={32} />
                        </td>
                        <td onClick={e => toggleWatch(e, coin)} style={{ cursor: 'pointer' }}>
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
              No coins match "<strong>{search}</strong>"
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
