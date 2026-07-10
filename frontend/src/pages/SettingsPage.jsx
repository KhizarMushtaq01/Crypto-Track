import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import { User, Lock, Bell, Palette, Trash2, Eye, EyeOff, CheckCircle, AlertTriangle, LogOut, Save } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import { userAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import { generateAvatar } from '../utils/format';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const TABS = [
  { id:'profile',       label:'Profile',       icon:User         },
  { id:'security',      label:'Security',      icon:Lock         },
  { id:'notifications', label:'Notifications', icon:Bell         },
  { id:'appearance',    label:'Appearance',    icon:Palette      },
  { id:'danger',        label:'Danger Zone',   icon:Trash2       },
];

const Field = ({ label, hint, children, error }) => (
  <div className="form-group">
    <label className="form-label">{label}</label>
    {children}
    {hint  && <p className="form-hint">{hint}</p>}
    {error && <p className="form-error"><AlertTriangle size={12}/>{error}</p>}
  </div>
);

const Toggle = ({ checked, onChange, label, desc }) => (
  <label style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16, padding:'14px 16px', borderRadius:12, background:'rgba(255,255,255,0.025)', border:'1px solid var(--border)', cursor:'pointer' }}>
    <div>
      <p style={{ fontSize:14, fontWeight:500, color:'var(--text-1)', marginBottom:3 }}>{label}</p>
      {desc && <p style={{ fontSize:12.5, color:'var(--text-3)' }}>{desc}</p>}
    </div>
    <div style={{ position:'relative', flexShrink:0, marginTop:2 }} onClick={e => { e.stopPropagation(); onChange(!checked); }}>
      <div style={{ width:44, height:24, borderRadius:99, background: checked ? 'var(--cyan)' : 'rgba(255,255,255,0.12)', transition:'background .2s', cursor:'pointer' }} />
      <div style={{ position:'absolute', top:3, left: checked ? 23 : 3, width:18, height:18, background:'#fff', borderRadius:'50%', transition:'left .2s', pointerEvents:'none' }} />
    </div>
  </label>
);

const PillSelect = ({ options, value, onChange }) => (
  <div className="pill-row">
    {options.map(([v,l]) => (
      <button key={v} onClick={() => onChange(v)} className={`pill${value===v?' active':''}`}>{l}</button>
    ))}
  </div>
);

export default function SettingsPage() {
  const { user, updateUser, logout } = useAuthStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({
    firstName: user?.firstName||'', lastName: user?.lastName||'',
    username:  user?.username||'',  bio:       user?.bio||'',
    phone:     user?.phone||'',     country:   user?.country||'',
    timezone:  user?.timezone||'UTC', currency: user?.currency||'USD',
  });

  const [pw, setPw] = useState({ current:'', new:'', confirm:'' });
  const [showPw, setShowPw] = useState({ current:false, new:false, confirm:false });

  const [prefs, setPrefs] = useState({
    theme:       user?.preferences?.theme||'dark',
    chartType:   user?.preferences?.chartType||'area',
    defaultView: user?.preferences?.defaultView||'crypto',
    dataRefreshInterval: user?.preferences?.dataRefreshInterval||30,
    notifications: {
      email:       user?.preferences?.notifications?.email       ?? true,
      priceAlerts: user?.preferences?.notifications?.priceAlerts ?? true,
      newsAlerts:  user?.preferences?.notifications?.newsAlerts  ?? false,
      weeklyReport:user?.preferences?.notifications?.weeklyReport?? true,
      push:        user?.preferences?.notifications?.push        ?? false,
    },
  });

  const [deleteConfirm, setDeleteConfirm] = useState('');

  const save = async (fn, successMsg) => {
    setSaving(true);
    try { await fn(); toast.success(successMsg); }
    catch (err) { toast.error(err.response?.data?.error || 'Save failed'); }
    setSaving(false);
  };

  const handleProfileSave = () => save(async () => {
    const { data } = await userAPI.updateProfile(profile);
    updateUser(data.user);
  }, 'Profile updated!');

  const handlePasswordChange = () => save(async () => {
    if (pw.new !== pw.confirm) throw new Error('Passwords do not match');
    if (pw.new.length < 8) throw new Error('Min 8 characters');
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(pw.new)) throw new Error('Need uppercase, lowercase & number');
    await userAPI.changePassword({ currentPassword: pw.current, newPassword: pw.new });
    setPw({ current:'', new:'', confirm:'' });
  }, 'Password changed!');

  const handlePrefsSave = () => save(async () => {
    await userAPI.updatePreferences(prefs);
    updateUser({ preferences: prefs });
  }, 'Preferences saved!');

  const handleDelete = async () => {
    if (deleteConfirm !== 'DELETE') return toast.error('Type DELETE to confirm');
    setSaving(true);
    try {
      await userAPI.deleteAccount();
      await logout();
      toast.success('Account deleted');
      navigate('/');
    } catch (_) { toast.error('Deletion failed'); }
    setSaving(false);
  };

  const PwField = ({ id, label }) => (
    <Field label={label}>
      <div style={{ position:'relative' }}>
        <input type={showPw[id] ? 'text':'password'} className="input" style={{ paddingRight:44 }}
          placeholder="••••••••" value={pw[id]} onChange={e => setPw(p => ({ ...p, [id]: e.target.value }))} />
        <button type="button" onClick={() => setShowPw(p => ({ ...p, [id]:!p[id] }))}
          style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-3)', cursor:'pointer', padding:4 }}>
          {showPw[id] ? <EyeOff size={16}/> : <Eye size={16}/>}
        </button>
      </div>
    </Field>
  );

  return (
    <MainLayout>
      <div style={{ paddingTop:8, display:'flex', flexDirection:'column', gap:24 }}>
        <div>
          <h1 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:4 }}>Settings</h1>
          <p style={{ fontSize:13.5, color:'var(--text-3)' }}>Manage your account preferences and security</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:24, alignItems:'start' }}>

          {/* Tab rail */}
          <div className="card" style={{ padding:'10px 8px' }}>
            {TABS.map(({ id, label, icon:Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`settings-tab${tab===id?' active':''}${id==='danger'?' danger':''}`}>
                <Icon size={16} style={{ flexShrink:0 }} />
                {label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0 }} transition={{ duration:.22 }}>

              {tab === 'profile' && (
                <div className="card" style={{ padding:28 }}>
                  {/* User banner */}
                  <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:28, padding:'18px 20px', background:'rgba(255,255,255,0.025)', borderRadius:14, border:'1px solid var(--border)' }}>
                    <div style={{ width:56, height:56, borderRadius:'50%', background:'var(--grad-main)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:800, color:'#fff', flexShrink:0 }}>
                      {user?.avatar ? <img src={user.avatar} alt="" style={{ width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover' }}/> : generateAvatar(`${user?.firstName} ${user?.lastName}`)}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontWeight:700, fontSize:16, color:'var(--text-1)' }}>{user?.firstName} {user?.lastName}</p>
                      <p style={{ fontSize:13, color:'var(--text-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.email}</p>
                    </div>
                    <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                      <span className={`badge ${user?.isEmailVerified ? 'badge-green' : 'badge-red'}`} style={{ fontSize:11 }}>
                        {user?.isEmailVerified ? <><CheckCircle size={10}/>Verified</> : <>⚠ Unverified</>}
                      </span>
                      <span className="badge badge-cyan" style={{ fontSize:11, textTransform:'capitalize' }}>{user?.plan}</span>
                    </div>
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <Field label="First Name">
                      <input className="input" value={profile.firstName} onChange={e => setProfile(p=>({...p,firstName:e.target.value}))} />
                    </Field>
                    <Field label="Last Name">
                      <input className="input" value={profile.lastName} onChange={e => setProfile(p=>({...p,lastName:e.target.value}))} />
                    </Field>
                    <Field label="Username" hint="Letters, numbers, underscores only">
                      <input className="input" placeholder="@username" value={profile.username} onChange={e => setProfile(p=>({...p,username:e.target.value.replace(/[^a-zA-Z0-9_]/,'')}))} />
                    </Field>
                    <Field label="Phone">
                      <input className="input" placeholder="+1 (555) 000-0000" value={profile.phone} onChange={e => setProfile(p=>({...p,phone:e.target.value}))} />
                    </Field>
                  </div>

                  <Field label="Bio" hint="Max 500 characters">
                    <textarea className="input" rows={3} placeholder="Tell us about yourself..." value={profile.bio} onChange={e => setProfile(p=>({...p,bio:e.target.value}))} maxLength={500} />
                  </Field>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:16 }}>
                    <Field label="Country">
                      <input className="input" placeholder="United States" value={profile.country} onChange={e => setProfile(p=>({...p,country:e.target.value}))} />
                    </Field>
                    <Field label="Currency">
                      <select className="input" value={profile.currency} onChange={e => setProfile(p=>({...p,currency:e.target.value}))}>
                        {['USD','EUR','GBP','JPY','CAD','AUD','CHF','SGD'].map(c=><option key={c}>{c}</option>)}
                      </select>
                    </Field>
                    <Field label="Timezone">
                      <select className="input" value={profile.timezone} onChange={e => setProfile(p=>({...p,timezone:e.target.value}))}>
                        {['UTC','America/New_York','America/Los_Angeles','Europe/London','Europe/Paris','Asia/Tokyo','Asia/Singapore','Asia/Dubai'].map(tz=><option key={tz}>{tz}</option>)}
                      </select>
                    </Field>
                  </div>

                  <div style={{ marginTop:8 }}>
                    <button onClick={handleProfileSave} disabled={saving} className="btn btn-primary">
                      {saving ? <><div style={{ width:15,height:15,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite' }}/> Saving...</> : <><Save size={15}/> Save Profile</>}
                    </button>
                  </div>
                </div>
              )}

              {tab === 'security' && (
                <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                  <div className="card" style={{ padding:28 }}>
                    <h2 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:20, paddingBottom:14, borderBottom:'1px solid var(--border)' }}>Change Password</h2>
                    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                      <PwField id="current" label="Current Password" />
                      <PwField id="new"     label="New Password" />
                      <PwField id="confirm" label="Confirm New Password" />
                      <div>
                        <button onClick={handlePasswordChange} disabled={saving} className="btn btn-primary">
                          {saving ? 'Updating...' : 'Update Password'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="card" style={{ padding:28 }}>
                    <h2 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:16 }}>Active Sessions</h2>
                    <div style={{ padding:'16px 20px', background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.15)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div>
                        <p style={{ fontWeight:600, fontSize:14 }}>Current session</p>
                        <p style={{ fontSize:12.5, color:'var(--text-3)', marginTop:3 }}>{navigator.platform} · Active now</p>
                      </div>
                      <span className="badge badge-green" style={{ fontSize:11 }}>Current</span>
                    </div>
                    <button onClick={async () => { await logout(); navigate('/'); }} className="btn btn-ghost btn-sm" style={{ marginTop:14, color:'var(--red)' }}>
                      <LogOut size={14}/> Sign out all devices
                    </button>
                  </div>
                </div>
              )}

              {tab === 'notifications' && (
                <div className="card" style={{ padding:28 }}>
                  <h2 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:20, paddingBottom:14, borderBottom:'1px solid var(--border)' }}>Notification Preferences</h2>
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    {[
                      { k:'email',       l:'Email Notifications', d:'Receive important account emails' },
                      { k:'priceAlerts', l:'Price Alert Emails',  d:'Email when your price alerts trigger' },
                      { k:'newsAlerts',  l:'Market News Digest',  d:'Daily summary of market-moving news' },
                      { k:'weeklyReport',l:'Weekly Report',       d:'Your portfolio performance every week' },
                      { k:'push',        l:'Push Notifications',  d:'Browser push notifications (beta)' },
                    ].map(({ k, l, d }) => (
                      <Toggle key={k} label={l} desc={d}
                        checked={prefs.notifications[k]}
                        onChange={v => setPrefs(p => ({ ...p, notifications:{ ...p.notifications, [k]:v } }))} />
                    ))}
                  </div>
                  <div style={{ marginTop:20 }}>
                    <button onClick={handlePrefsSave} disabled={saving} className="btn btn-primary"><Save size={15}/> Save Preferences</button>
                  </div>
                </div>
              )}

              {tab === 'appearance' && (
                <div className="card" style={{ padding:28 }}>
                  <h2 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:20, paddingBottom:14, borderBottom:'1px solid var(--border)' }}>Display & Preferences</h2>
                  <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
                    <Field label="Theme">
                      <PillSelect value={prefs.theme} onChange={v => setPrefs(p=>({...p,theme:v}))}
                        options={[['dark','🌙 Dark'],['light','☀️ Light'],['auto','🖥 System']]} />
                    </Field>
                    <Field label="Default Chart Type">
                      <PillSelect value={prefs.chartType} onChange={v => setPrefs(p=>({...p,chartType:v}))}
                        options={[['area','Area'],['line','Line'],['candlestick','Candlestick']]} />
                    </Field>
                    <Field label="Default Dashboard View">
                      <PillSelect value={prefs.defaultView} onChange={v => setPrefs(p=>({...p,defaultView:v}))}
                        options={[['crypto','Crypto'],['stocks','Stocks'],['portfolio','Portfolio']]} />
                    </Field>
                    <Field label={`Data Refresh: every ${prefs.dataRefreshInterval}s`} hint="How often prices update in real-time">
                      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                        <input type="range" min={10} max={120} step={10} value={prefs.dataRefreshInterval}
                          onChange={e => setPrefs(p=>({...p,dataRefreshInterval:+e.target.value}))}
                          style={{ flex:1, accentColor:'var(--cyan)' }} />
                        <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:13, color:'var(--cyan)', width:40, textAlign:'right' }}>{prefs.dataRefreshInterval}s</span>
                      </div>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text-3)', marginTop:4 }}>
                        <span>10s</span><span>60s</span><span>120s</span>
                      </div>
                    </Field>
                    <div>
                      <button onClick={handlePrefsSave} disabled={saving} className="btn btn-primary"><Save size={15}/> Save Appearance</button>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'danger' && (
                <div className="card" style={{ padding:28, borderColor:'rgba(255,71,87,0.2)', background:'rgba(255,71,87,0.025)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20, paddingBottom:16, borderBottom:'1px solid rgba(255,71,87,0.15)' }}>
                    <AlertTriangle size={18} color="var(--red)" />
                    <h2 style={{ fontSize:'1.05rem', fontWeight:700, color:'var(--red)' }}>Danger Zone</h2>
                  </div>
                  <p style={{ fontSize:14, color:'var(--text-2)', marginBottom:20, lineHeight:1.75 }}>
                    Permanently delete your account and all associated data — portfolios, watchlists, alerts, and preferences.
                    <strong style={{ color:'var(--red)' }}> This cannot be undone.</strong>
                  </p>
                  <div style={{ background:'rgba(255,71,87,0.08)', border:'1px solid rgba(255,71,87,0.2)', borderRadius:12, padding:'20px 22px', marginBottom:20 }}>
                    <p style={{ fontSize:13, color:'var(--text-2)', marginBottom:10 }}>
                      Type <strong style={{ color:'var(--red)', fontFamily:'JetBrains Mono,monospace' }}>DELETE</strong> to confirm:
                    </p>
                    <input className="input" placeholder="DELETE" value={deleteConfirm}
                      onChange={e => setDeleteConfirm(e.target.value)}
                      style={{ borderColor: deleteConfirm === 'DELETE' ? 'var(--red)' : '', fontFamily:'JetBrains Mono,monospace', letterSpacing:'0.05em' }} />
                  </div>
                  <button onClick={handleDelete} disabled={saving || deleteConfirm !== 'DELETE'}
                    className="btn btn-danger">
                    <Trash2 size={15} /> {saving ? 'Deleting...' : 'Delete My Account'}
                  </button>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @media(max-width:900px){ .settings-grid{grid-template-columns:1fr !important;} } @media(max-width:640px){ .profile-fields{grid-template-columns:1fr !important;} }`}</style>
    </MainLayout>
  );
}
