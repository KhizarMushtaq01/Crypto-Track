import PublicLayout from '../components/layout/PublicLayout';
import { FileText } from 'lucide-react';

const Section = ({ num, title, children }) => (
  <>
    <h2>{num}. {title}</h2>
    <div>{children}</div>
    <hr className="policy-divider" />
  </>
);

export default function TermsPage() {
  return (
    <PublicLayout>
      <div style={{ background:'linear-gradient(135deg,rgba(123,47,247,0.07) 0%,rgba(0,212,255,0.07) 100%)', borderBottom:'1px solid var(--border)', padding:'64px 0 48px' }}>
        <div className="policy-content">
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'rgba(123,47,247,0.12)', border:'1px solid rgba(123,47,247,0.22)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <FileText size={24} color="var(--purple)" />
            </div>
            <div>
              <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--purple)' }}>Legal</p>
              <h1 style={{ fontSize:'2rem', fontWeight:800, margin:0 }}>Terms of Service</h1>
            </div>
          </div>
          <p style={{ color:'var(--text-2)', fontSize:15, marginBottom:6 }}>
            By using CryptoTrack you agree to these terms. Please read them carefully.
          </p>
          <p style={{ color:'var(--text-3)', fontSize:13 }}>Last updated: January 15, 2025 · Effective: January 15, 2025</p>
        </div>
      </div>

      <div style={{ padding:'56px 0 80px' }}>
        <div className="policy-content">

          <div style={{ background:'rgba(255,71,87,0.07)', border:'1px solid rgba(255,71,87,0.2)', borderRadius:14, padding:'18px 22px', marginBottom:32 }}>
            <p style={{ fontSize:14, color:'var(--red)', fontWeight:600, margin:0 }}>
              ⚠️ Not Financial Advice — CryptoTrack provides market data and tools for informational purposes only. Nothing on this platform constitutes financial, investment, or trading advice.
            </p>
          </div>

          <Section num="1" title="Acceptance of Terms">
            <p>By accessing or using CryptoTrack ("Service", "we", "us"), you confirm you are at least 18 years old and agree to be legally bound by these Terms. If you do not agree, you must not use the Service.</p>
            <p>These Terms apply to all visitors, registered users, and anyone who accesses or uses the Service.</p>
          </Section>

          <Section num="2" title="Description of Service">
            <p>CryptoTrack provides:</p>
            <ul>
              <li>Real-time and delayed cryptocurrency and stock market price data</li>
              <li>Portfolio tracking and performance analytics</li>
              <li>Personalised price alert notifications</li>
              <li>Market news aggregation</li>
              <li>Watchlist management tools</li>
            </ul>
            <p>Market data is sourced from third-party APIs (CoinGecko, Finnhub, etc.) and may be delayed or contain errors. We do not guarantee data accuracy, completeness, or timeliness.</p>
          </Section>

          <Section num="3" title="User Accounts">
            <p>You are responsible for maintaining the confidentiality of your credentials. You agree to:</p>
            <ul>
              <li>Provide accurate and complete registration information</li>
              <li>Update your information to keep it current</li>
              <li>Immediately notify us of any unauthorised account access</li>
              <li>Not share your account with others</li>
            </ul>
            <p>We reserve the right to terminate accounts that violate these Terms, without prior notice.</p>
          </Section>

          <Section num="4" title="Acceptable Use">
            <p>You must not use CryptoTrack to:</p>
            <ul>
              <li>Violate any applicable law or regulation</li>
              <li>Infringe intellectual property rights</li>
              <li>Transmit malware or attempt to hack our systems</li>
              <li>Scrape or bulk-download data without written permission</li>
              <li>Impersonate another person or entity</li>
              <li>Engage in market manipulation or spreading false information</li>
              <li>Use automated bots to access the Service beyond our published API limits</li>
            </ul>
          </Section>

          <Section num="5" title="Intellectual Property">
            <p>The CryptoTrack brand, logo, design, software, and original content are owned by us and protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent.</p>
            <p>Market data is sourced from third-party providers and subject to their respective licences.</p>
          </Section>

          <Section num="6" title="Not Financial Advice">
            <p><strong>IMPORTANT:</strong> All information provided by CryptoTrack — including prices, charts, portfolio analytics, and news — is for <strong>informational purposes only</strong>. It does not constitute:</p>
            <ul>
              <li>Financial, investment, or trading advice</li>
              <li>A recommendation to buy, sell, or hold any asset</li>
              <li>An offer or solicitation to trade securities</li>
            </ul>
            <p>Cryptocurrency and stock investments carry significant risk. Past performance does not guarantee future results. Always consult a qualified financial advisor before making investment decisions.</p>
          </Section>

          <Section num="7" title="Disclaimers & Limitation of Liability">
            <p>THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. TO THE FULLEST EXTENT PERMITTED BY LAW:</p>
            <ul>
              <li>We disclaim all warranties, express or implied</li>
              <li>We are not liable for any trading losses arising from use of our data</li>
              <li>We are not liable for service interruptions or data inaccuracies</li>
              <li>Our total liability shall not exceed the amount you paid us in the past 12 months</li>
            </ul>
          </Section>

          <Section num="8" title="Termination">
            <p>You may delete your account at any time from Settings → Danger Zone. We may suspend or terminate your access immediately if you breach these Terms, without refund of any prepaid fees.</p>
          </Section>

          <Section num="9" title="Governing Law">
            <p>These Terms are governed by and construed in accordance with applicable laws. Any disputes shall be resolved through binding arbitration, except where prohibited by local law.</p>
          </Section>

          <Section num="10" title="Changes to Terms">
            <p>We may update these Terms at any time. We will provide at least 14 days notice via email for material changes. Continued use after changes take effect constitutes acceptance of the new Terms.</p>
          </Section>

          <div style={{ background:'rgba(123,47,247,0.05)', border:'1px solid rgba(123,47,247,0.15)', borderRadius:16, padding:24 }}>
            <h3 style={{ marginBottom:8, fontSize:'1rem' }}>Legal Questions?</h3>
            <p style={{ fontSize:14, color:'var(--text-2)', margin:0 }}>
              Contact us at <a href="mailto:legal@cryptotrack.com">legal@cryptotrack.com</a> or via our <a href="/contact" style={{ color:'var(--cyan)' }}>contact form</a>.
            </p>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
