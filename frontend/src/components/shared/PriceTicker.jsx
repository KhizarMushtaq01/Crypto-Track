import { useQuery } from '@tanstack/react-query';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cryptoAPI } from '../../services/api';
import { formatPrice, formatPercent } from '../../utils/format';

export default function PriceTicker() {
  const { data: coins = [] } = useQuery({
    queryKey: ['ticker'],
    queryFn: () => cryptoAPI.getMarkets({ limit: 20 }).then(r => r.data),
    refetchInterval: 30000,
    staleTime: 20000,
  });

  if (!coins.length) return null;

  const items = [...coins, ...coins]; // doubled for seamless loop

  return (
    <div style={{
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      padding: '8px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0,
        animation: 'tickerScroll 55s linear infinite',
      }}
        onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
        onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}>
        {items.map((coin, i) => {
          const up = coin.price_change_percentage_24h >= 0;
          return (
            <span key={`${coin.id}-${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0 20px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
              <img src={coin.image} alt={coin.symbol} style={{ width: 16, height: 16, borderRadius: '50%', flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-2)' }}>{coin.symbol}</span>
              <span style={{ fontSize: 12.5, fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, color: 'var(--text-1)' }}>{formatPrice(coin.current_price)}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5, fontWeight: 700, color: up ? 'var(--green)' : 'var(--red)' }}>
                {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {formatPercent(coin.price_change_percentage_24h)}
              </span>
            </span>
          );
        })}
      </div>
      <style>{`@keyframes tickerScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
