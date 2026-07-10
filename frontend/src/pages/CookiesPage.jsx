import PublicLayout from '../components/layout/PublicLayout';
import { Cookie } from 'lucide-react';

export default function CookiesPage() {
  return (
    <PublicLayout>
      <div style={{ background:'linear-gradient(135deg,rgba(247,195,42,0.07) 0%,rgba(255,140,0,0.07) 100%)', borderBottom:'1px solid var(--border)', padding:'64px 0 48px' }}>
        <div className="policy-content">
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'rgba(247,195,42,0.12)', border:'1px solid rgba(247,195,42,0.22)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Cookie size={24} color="var(--gold)" />
            </div>
            <div>
              <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--gold)' }}>Legal</p>
              <h1 style={{ fontSize:'2rem', fontWeight:800, margin:0 }}>Cookie Policy</h1>
            </div>
          </div>
          <p style={{ color:'var(--text-2)', fontSize:15, marginBottom:6 }}>How we use cookies and similar tracking technologies.</p>
          <p style={{ color:'var(--text-3)', fontSize:13 }}>Last updated: January 15, 2025</p>
        </div>
      </div>

      <div style={{ padding:'56px 0 80px' }}>
        <div className="policy-content">

          <h2>What Are Cookies?</h2>
          <p>Cookies are small text files stored on your device when you visit a website. They help us remember your preferences, keep you signed in, and understand how you use CryptoTrack.</p>
          <hr className="policy-divider" />

          <h2>Cookies We Use</h2>
          <div style={{ display:'grid', gap:12, marginBottom:24 }}>
            {[
              { name:'Essential Cookies', badge:'Required', color:'var(--red)', desc:'Authentication tokens, session identifiers, CSRF protection tokens. These are required for the app to function. Cannot be disabled.' },
              { name:'Preference Cookies', badge:'Functional', color:'var(--cyan)', desc:'Remember your theme, language, chart preferences, and notification settings.' },
              { name:'Analytics Cookies', badge:'Optional', color:'var(--green)', desc:'Help us understand which features are used and how to improve the product. Fully anonymised. Can be disabled in Settings.' },
            ].map(({ name, badge, color, desc }) => (
              <div key={name} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid var(--border)', borderRadius:12, padding:18 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                  <strong style={{ color:'var(--text-1)' }}>{name}</strong>
                  <span style={{ fontSize:11, fontWeight:700, padding:'2px 9px', borderRadius:99, background:`${color}15`, color, border:`1px solid ${color}30` }}>{badge}</span>
                </div>
                <p style={{ fontSize:13.5, color:'var(--text-2)', margin:0 }}>{desc}</p>
              </div>
            ))}
          </div>
          <hr className="policy-divider" />

          <h2>Managing Cookies</h2>
          <p>You can manage cookies through:</p>
          <ul>
            <li><strong>Browser settings</strong> — Most browsers allow you to block or delete cookies</li>
            <li><strong>Account settings</strong> — Toggle optional analytics in Settings → Privacy</li>
            <li><strong>Cookie banner</strong> — Accept or decline optional cookies on first visit</li>
          </ul>
          <p>Note: disabling essential cookies will prevent you from staying logged in.</p>
          <hr className="policy-divider" />

          <h2>Third-Party Cookies</h2>
          <p>We do <strong>not</strong> use third-party advertising cookies. We do not allow ad networks or data brokers to set cookies on our platform.</p>
          <hr className="policy-divider" />

          <h2>Contact</h2>
          <p>Questions? Email <a href="mailto:privacy@cryptotrack.com">privacy@cryptotrack.com</a>.</p>
        </div>
      </div>
    </PublicLayout>
  );
}
