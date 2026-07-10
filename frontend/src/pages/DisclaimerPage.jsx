import PublicLayout from '../components/layout/PublicLayout';
import { AlertTriangle } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <PublicLayout>
      <div style={{ background:'linear-gradient(135deg,rgba(255,71,87,0.07) 0%,rgba(255,140,0,0.07) 100%)', borderBottom:'1px solid var(--border)', padding:'64px 0 48px' }}>
        <div className="policy-content">
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'rgba(255,71,87,0.12)', border:'1px solid rgba(255,71,87,0.22)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <AlertTriangle size={24} color="var(--red)" />
            </div>
            <div>
              <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--red)' }}>Legal</p>
              <h1 style={{ fontSize:'2rem', fontWeight:800, margin:0 }}>Disclaimer</h1>
            </div>
          </div>
          <p style={{ color:'var(--text-2)', fontSize:15, marginBottom:6 }}>Important disclaimers about data accuracy and investment risk.</p>
          <p style={{ color:'var(--text-3)', fontSize:13 }}>Last updated: January 15, 2025</p>
        </div>
      </div>

      <div style={{ padding:'56px 0 80px' }}>
        <div className="policy-content">
          <div style={{ background:'rgba(255,71,87,0.08)', border:'1px solid rgba(255,71,87,0.25)', borderRadius:14, padding:'20px 24px', marginBottom:32 }}>
            <p style={{ fontWeight:700, color:'var(--red)', fontSize:15, margin:'0 0 6px' }}>⚠️ Investment Risk Warning</p>
            <p style={{ color:'var(--text-2)', fontSize:14, margin:0 }}>Cryptocurrency and stock investments involve substantial risk of loss. The value of investments can go down as well as up. Never invest more than you can afford to lose.</p>
          </div>

          <h2>No Financial Advice</h2>
          <p>Nothing on CryptoTrack constitutes financial, investment, tax, or legal advice. All content — including prices, charts, portfolio analytics, watchlists, and market news — is provided for <strong>informational and educational purposes only</strong>.</p>
          <hr className="policy-divider" />

          <h2>Data Accuracy</h2>
          <p>Market data is sourced from third-party APIs and providers. While we strive for accuracy, we cannot guarantee that prices, volumes, or other market data are correct, complete, or up-to-date. Data may be:</p>
          <ul>
            <li>Delayed by 15–30 minutes or more</li>
            <li>Subject to API outages or errors</li>
            <li>Different from prices on specific exchanges</li>
            <li>Impacted by data provider limitations</li>
          </ul>
          <p>Always verify prices on the relevant exchange before making any trading decision.</p>
          <hr className="policy-divider" />

          <h2>Past Performance</h2>
          <p>Historical price data and portfolio performance shown on CryptoTrack are for reference only. Past performance does not guarantee or predict future results.</p>
          <hr className="policy-divider" />

          <h2>Third-Party Content</h2>
          <p>News articles and external links are sourced from third parties. CryptoTrack does not endorse, verify, or take responsibility for third-party content.</p>
          <hr className="policy-divider" />

          <h2>Seek Professional Advice</h2>
          <p>Before making any investment decisions, consult a qualified and regulated financial advisor who understands your personal financial situation and risk tolerance.</p>

          <div style={{ background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:16, padding:24, marginTop:32 }}>
            <p style={{ fontSize:14, color:'var(--text-2)', margin:0 }}>
              Questions? Contact <a href="mailto:legal@cryptotrack.com">legal@cryptotrack.com</a> or see our <a href="/terms" style={{ color:'var(--cyan)' }}>Terms of Service</a>.
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
