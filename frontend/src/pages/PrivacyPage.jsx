import PublicLayout from '../components/layout/PublicLayout';
import { Shield } from 'lucide-react';

const Section = ({ title, children }) => (
  <>
    <h2>{title}</h2>
    <div>{children}</div>
    <hr className="policy-divider" />
  </>
);

export default function PrivacyPage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,rgba(0,212,255,0.07) 0%,rgba(123,47,247,0.07) 100%)', borderBottom:'1px solid var(--border)', padding:'64px 0 48px' }}>
        <div className="policy-content">
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'rgba(0,212,255,0.12)', border:'1px solid rgba(0,212,255,0.22)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Shield size={24} color="var(--cyan)" />
            </div>
            <div>
              <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--cyan)' }}>Legal</p>
              <h1 style={{ fontSize:'2rem', fontWeight:800, margin:0 }}>Privacy Policy</h1>
            </div>
          </div>
          <p style={{ color:'var(--text-2)', fontSize:15, marginBottom:6 }}>
            At CryptoTrack, your privacy is our priority. This policy explains how we collect, use, and protect your personal information.
          </p>
          <p style={{ color:'var(--text-3)', fontSize:13 }}>Last updated: January 15, 2025 · Effective: January 15, 2025</p>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding:'56px 0 80px' }}>
        <div className="policy-content">

          <Section title="1. Information We Collect">
            <p><strong>Account information:</strong> When you create an account, we collect your name, email address, and password (stored as a secure bcrypt hash). For OAuth sign-ins (Google, Apple, Twitter/X, Facebook), we receive your name, email, and profile picture from the provider.</p>
            <p><strong>Usage data:</strong> We log which pages you visit, features you use, search queries, and click events to improve the product. This data is anonymised where possible.</p>
            <p><strong>Technical data:</strong> IP address, browser type and version, operating system, device identifiers, and timezone. This helps us detect fraud and provide region-appropriate content.</p>
            <p><strong>Financial preferences (not financial data):</strong> Watchlists, portfolio entries, and price alerts you configure. We do <em>not</em> connect to or access any real brokerage or exchange accounts.</p>
          </Section>

          <Section title="2. How We Use Your Information">
            <ul>
              <li>Provide, personalise, and improve our services</li>
              <li>Send account-related emails (verification, password reset, price alerts you enabled)</li>
              <li>Detect and prevent fraud, abuse, and security incidents</li>
              <li>Comply with legal obligations</li>
              <li>Aggregate analytics to understand feature usage (never sold to advertisers)</li>
            </ul>
            <p><strong>We do not sell, rent, or trade your personal information to third parties for marketing purposes.</strong></p>
          </Section>

          <Section title="3. Cookies & Tracking">
            <p><strong>Essential cookies:</strong> Required for authentication sessions and security. Cannot be disabled without breaking the app.</p>
            <p><strong>Analytics cookies:</strong> Optional. Help us understand how users interact with CryptoTrack. You can opt out in Settings → Privacy.</p>
            <p><strong>No third-party ad cookies:</strong> We do not serve ads and do not allow advertising trackers on our platform.</p>
          </Section>

          <Section title="4. Data Sharing">
            <p>We share your data only with:</p>
            <ul>
              <li><strong>Infrastructure providers</strong> (hosting, CDN) — under strict data-processing agreements</li>
              <li><strong>OAuth providers</strong> (Google, Apple, etc.) — only what you authorise during sign-in</li>
              <li><strong>Law enforcement</strong> — only when legally required with a valid court order</li>
            </ul>
            <p>We never share data with data brokers or marketing companies.</p>
          </Section>

          <Section title="5. Data Security">
            <p>We implement industry-standard security measures including:</p>
            <ul>
              <li>TLS 1.3 encryption for all data in transit</li>
              <li>bcrypt (12 rounds) for password hashing</li>
              <li>JWT access tokens (15-minute expiry) with refresh token rotation</li>
              <li>Account lockout after 5 failed login attempts</li>
              <li>Rate limiting on all API endpoints</li>
              <li>Regular security audits and dependency updates</li>
            </ul>
          </Section>

          <Section title="6. Data Retention">
            <p>We retain your account data for as long as your account is active. After deletion:</p>
            <ul>
              <li>Account data is anonymised within 30 days</li>
              <li>Backup copies are purged within 90 days</li>
              <li>Aggregated/anonymised analytics may be retained indefinitely</li>
              <li>Legal compliance data may be retained up to 7 years</li>
            </ul>
          </Section>

          <Section title="7. Your Rights (GDPR / CCPA)">
            <p>Depending on your location, you have the right to:</p>
            <ul>
              <li><strong>Access</strong> — Request a copy of your personal data</li>
              <li><strong>Rectification</strong> — Correct inaccurate data in Settings</li>
              <li><strong>Erasure</strong> — Delete your account and all data from Settings → Danger Zone</li>
              <li><strong>Portability</strong> — Export your portfolio and watchlist data as CSV</li>
              <li><strong>Opt-out</strong> — Disable non-essential cookies and marketing emails</li>
            </ul>
            <p>To exercise these rights, use your account settings or email <a href="mailto:privacy@cryptotrack.com">privacy@cryptotrack.com</a>.</p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>CryptoTrack is not directed at children under 18. We do not knowingly collect personal information from minors. If you believe a minor has registered, please contact us immediately.</p>
          </Section>

          <Section title="9. International Transfers">
            <p>Your data may be processed in countries outside your own. We ensure appropriate safeguards (Standard Contractual Clauses for EU/EEA users) are in place for all international transfers.</p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>We will notify registered users via email of material changes at least 14 days before they take effect. The "Last updated" date above will always reflect the most recent version.</p>
          </Section>

          <div style={{ background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:16, padding:24 }}>
            <h3 style={{ marginBottom:8, fontSize:'1rem' }}>Questions about Privacy?</h3>
            <p style={{ fontSize:14, color:'var(--text-2)', margin:0 }}>
              Contact our Data Protection Officer at{' '}
              <a href="mailto:privacy@cryptotrack.com">privacy@cryptotrack.com</a>
              {' '}or use our{' '}
              <a href="/contact" style={{ color:'var(--cyan)' }}>contact form</a>.
            </p>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
