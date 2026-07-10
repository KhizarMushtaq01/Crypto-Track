import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Users, BarChart2, MessageSquare, Shield, CheckCircle, Ban, Trash2, Search, ChevronLeft, ChevronRight, X } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import { adminAPI } from '../services/api';
import { formatDate, timeAgo } from '../utils/format';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function AdminOverview() {
  const { data: stats } = useQuery({ queryKey:['admin-stats'], queryFn:()=>adminAPI.getStats().then(r=>r.data) });
  const chartData = stats?.userGrowth?.map(d=>({ name:`${d._id.month}/${String(d._id.year).slice(2)}`, users:d.count })) || [];
  const cards = [
    { label:'Total Users',  value:stats?.totalUsers,   color:'var(--cyan)',   sub:`+${stats?.newUsers||0} this month` },
    { label:'Active',       value:stats?.activeUsers,  color:'var(--green)'  },
    { label:'Banned',       value:stats?.bannedUsers,  color:'var(--red)'    },
    { label:'Open Tickets', value:stats?.openContacts, color:'var(--orange)', sub:`${stats?.totalContacts||0} total`  },
  ];
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <div className="grid-4">
        {cards.map(c=>(
          <div key={c.label} className="stat-card">
            <div style={{ fontSize:'1.8rem', fontWeight:800, fontFamily:'JetBrains Mono,monospace', color:c.color, marginBottom:4 }}>{c.value??'—'}</div>
            <div style={{ fontSize:13, color:'var(--text-3)' }}>{c.label}</div>
            {c.sub && <div style={{ fontSize:12, color:'var(--text-2)', marginTop:3 }}>{c.sub}</div>}
          </div>
        ))}
      </div>
      {chartData.length > 0 && (
        <div className="card" style={{ padding:22 }}>
          <h3 style={{ fontWeight:700, marginBottom:16, fontSize:'0.95rem' }}>User Growth (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity={.85}/>
                  <stop offset="100%" stopColor="#7b2ff7" stopOpacity={.65}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="name" tick={{ fill:'#475569', fontSize:12 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'#475569', fontSize:12 }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ background:'#0f1520', border:'1px solid rgba(0,212,255,0.15)', borderRadius:10, color:'#e2e8f0', fontSize:13 }}/>
              <Bar dataKey="users" fill="url(#bg)" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function AdminUsers() {
  const qc = useQueryClient();
  const [search, setSearch] = useState(''); const [role, setRole] = useState(''); const [status, setStatus] = useState(''); const [page, setPage] = useState(1);
  const [editUser, setEditUser] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey:['admin-users',search,role,status,page],
    queryFn:()=>adminAPI.getUsers({ search,role,status,page,limit:15 }).then(r=>r.data),
  });

  const update = async (id, updates) => {
    try { await adminAPI.updateUser(id, updates); qc.invalidateQueries(['admin-users']); toast.success('Updated'); setEditUser(null); }
    catch (_) { toast.error('Failed'); }
  };
  const del = async id => {
    if (!confirm('Delete user?')) return;
    try { await adminAPI.deleteUser(id); qc.invalidateQueries(['admin-users']); toast.success('Deleted'); }
    catch (_) { toast.error('Failed'); }
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
        <div style={{ position:'relative', flex:1, minWidth:200 }}>
          <Search size={15} style={{ position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-3)',pointerEvents:'none' }}/>
          <input className="input" style={{ paddingLeft:36 }} placeholder="Search users…" value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/>
        </div>
        <select className="input" style={{ width:130 }} value={role} onChange={e=>setRole(e.target.value)}>
          <option value="">All Roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
        </select>
        <select className="input" style={{ width:140 }} value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="banned">Banned</option>
        </select>
      </div>

      <div className="card scroll-x">
        <table className="data-table">
          <thead><tr>
            <th>User</th><th>Role</th><th>Status</th><th>Plan</th>
            <th>Joined</th><th>Last Login</th><th>Logins</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {isLoading
              ? Array.from({length:8}).map((_,i)=><tr key={i}>{Array.from({length:8}).map((_,j)=><td key={j}><div className="skeleton" style={{ height:14,width:80 }}/></td>)}</tr>)
              : data?.users?.map(u=>(
                <tr key={u._id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:32,height:32,borderRadius:'50%',background:'var(--grad-main)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:800,color:'#fff',flexShrink:0 }}>
                        {u.firstName?.[0]}{u.lastName?.[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight:600,fontSize:13.5 }}>{u.firstName} {u.lastName}</div>
                        <div style={{ fontSize:11.5,color:'var(--text-3)',maxWidth:160,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`badge ${u.role==='admin'?'badge-red':u.role==='moderator'?'badge-orange':'badge-cyan'}`} style={{ fontSize:11 }}>{u.role}</span></td>
                  <td>{u.isBanned?<span className="badge badge-red" style={{ fontSize:11 }}>Banned</span>:u.isActive?<span className="badge badge-green" style={{ fontSize:11 }}>Active</span>:<span className="badge badge-muted" style={{ fontSize:11 }}>Inactive</span>}</td>
                  <td><span className="badge badge-purple" style={{ fontSize:11,textTransform:'capitalize' }}>{u.plan}</span></td>
                  <td style={{ fontSize:12.5,color:'var(--text-3)' }}>{formatDate(u.createdAt)}</td>
                  <td style={{ fontSize:12.5,color:'var(--text-3)' }}>{u.lastLogin?timeAgo(u.lastLogin):'Never'}</td>
                  <td style={{ fontFamily:'JetBrains Mono,monospace',fontSize:13 }}>{u.totalLogins||0}</td>
                  <td>
                    <div style={{ display:'flex', gap:5 }}>
                      <button onClick={()=>setEditUser(u)} className="btn btn-ghost btn-sm">Edit</button>
                      <button onClick={()=>update(u._id,{isBanned:!u.isBanned})}
                        className="btn btn-ghost btn-sm" style={{ color:u.isBanned?'var(--green)':'var(--text-3)' }}>
                        {u.isBanned?'Unban':'Ban'}
                      </button>
                      <button onClick={()=>del(u._id)} className="btn btn-ghost btn-icon btn-sm" style={{ color:'var(--text-3)' }}
                        onMouseEnter={e=>e.currentTarget.style.color='var(--red)'}
                        onMouseLeave={e=>e.currentTarget.style.color='var(--text-3)'}>
                        <Trash2 size={13}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {data && data.pages > 1 && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontSize:13, color:'var(--text-3)' }}>Page {data.page} of {data.pages} ({data.total} users)</span>
          <div style={{ display:'flex', gap:8 }}>
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="btn btn-ghost btn-icon btn-sm"><ChevronLeft size={15}/></button>
            <button onClick={()=>setPage(p=>Math.min(data.pages,p+1))} disabled={page===data.pages} className="btn btn-ghost btn-icon btn-sm"><ChevronRight size={15}/></button>
          </div>
        </div>
      )}

      {editUser && (
        <div className="modal-backdrop" onClick={()=>setEditUser(null)}>
          <div className="modal" style={{ maxWidth:340 }} onClick={e=>e.stopPropagation()}>
            <div style={{ padding:'22px 24px' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                <h3 style={{ fontWeight:700 }}>Edit {editUser.firstName} {editUser.lastName}</h3>
                <button onClick={()=>setEditUser(null)} className="btn btn-ghost btn-icon"><X size={15}/></button>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {[['Role','role',['user','moderator','admin']],['Plan','plan',['free','pro','enterprise']]].map(([l,k,opts])=>(
                  <div key={k} className="form-group">
                    <label className="form-label">{l}</label>
                    <select className="input" defaultValue={editUser[k]} onChange={e=>update(editUser._id,{[k]:e.target.value})}>
                      {opts.map(o=><option key={o} value={o} style={{ textTransform:'capitalize' }}>{o.charAt(0).toUpperCase()+o.slice(1)}</option>)}
                    </select>
                  </div>
                ))}
                <button onClick={()=>update(editUser._id,{isBanned:!editUser.isBanned})}
                  className={`btn btn-sm ${editUser.isBanned?'btn-ghost':'btn-danger'}`} style={{ width:'100%', justifyContent:'center' }}>
                  {editUser.isBanned?'✓ Unban User':'Ban User'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminContacts() {
  const qc = useQueryClient();
  const [status, setStatus] = useState('');
  const { data, isLoading } = useQuery({ queryKey:['admin-contacts',status], queryFn:()=>adminAPI.getContacts({ status,limit:20 }).then(r=>r.data) });

  const update = async (id, updates) => {
    try { await adminAPI.updateContact(id, updates); qc.invalidateQueries(['admin-contacts']); toast.success('Updated'); }
    catch (_) { toast.error('Failed'); }
  };

  const statusBadge = { open:'badge-red', in_progress:'badge-orange', resolved:'badge-green', closed:'badge-muted' };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div className="pill-row">
        {[['','All'],['open','Open'],['in_progress','In Progress'],['resolved','Resolved'],['closed','Closed']].map(([v,l])=>(
          <button key={v} onClick={()=>setStatus(v)} className={`pill${status===v?' active':''}`}>{l}</button>
        ))}
      </div>

      {isLoading
        ? Array.from({length:4}).map((_,i)=><div key={i} className="skeleton" style={{ height:90, borderRadius:12 }}/>)
        : !data?.contacts?.length
          ? <div className="card" style={{ padding:'48px 24px', textAlign:'center', color:'var(--text-3)' }}>No {status||''}tickets found</div>
          : data.contacts.map(c=>(
              <div key={c._id} className="card" style={{ padding:'16px 20px' }}>
                <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:6 }}>
                      <span style={{ fontWeight:700, fontSize:14 }}>{c.name}</span>
                      <a href={`mailto:${c.email}`} style={{ fontSize:12.5, color:'var(--cyan)', textDecoration:'none' }}>{c.email}</a>
                      <span className={`badge ${statusBadge[c.status]||'badge-muted'}`} style={{ fontSize:11 }}>{c.status.replace('_',' ')}</span>
                      <span className={`badge ${c.priority==='urgent'?'badge-red':c.priority==='high'?'badge-orange':'badge-cyan'}`} style={{ fontSize:11 }}>{c.priority}</span>
                      <span className="badge badge-purple" style={{ fontSize:11 }}>{c.category}</span>
                    </div>
                    <div style={{ fontWeight:600, fontSize:13.5, marginBottom:4 }}>{c.subject}</div>
                    <p style={{ fontSize:13, color:'var(--text-3)', lineHeight:1.6, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{c.message}</p>
                    <div style={{ fontSize:12, color:'var(--text-3)', marginTop:6 }}>{timeAgo(c.createdAt)}</div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:6, flexShrink:0 }}>
                    {c.status==='open'       && <button onClick={()=>update(c._id,{status:'in_progress'})} className="btn btn-ghost btn-sm">Start</button>}
                    {c.status!=='resolved'   && <button onClick={()=>update(c._id,{status:'resolved'})} className="btn btn-ghost btn-sm" style={{ color:'var(--green)' }}>Resolve</button>}
                    {c.status!=='closed'     && <button onClick={()=>update(c._id,{status:'closed'})} className="btn btn-ghost btn-sm">Close</button>}
                  </div>
                </div>
              </div>
            ))
      }
    </div>
  );
}

const ADMIN_NAV = [
  { path:'/admin',          label:'Overview', icon:BarChart2     },
  { path:'/admin/users',    label:'Users',    icon:Users         },
  { path:'/admin/contacts', label:'Support',  icon:MessageSquare },
];

export default function AdminPage() {
  const loc = useLocation();
  return (
    <MainLayout>
      <div style={{ paddingTop:8, display:'flex', flexDirection:'column', gap:24 }}>
        {/* Admin header */}
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:44,height:44,borderRadius:13,background:'rgba(255,71,87,0.12)',border:'1px solid rgba(255,71,87,0.25)',display:'flex',alignItems:'center',justifyContent:'center' }}>
            <Shield size={22} color="var(--red)"/>
          </div>
          <div>
            <h1 style={{ fontSize:'1.3rem', fontWeight:800 }}>Admin Panel</h1>
            <p style={{ fontSize:13, color:'var(--text-3)' }}>Platform management &amp; analytics</p>
          </div>
        </div>

        {/* Sub-nav */}
        <div style={{ display:'flex', gap:8, paddingBottom:16, borderBottom:'1px solid var(--border)' }}>
          {ADMIN_NAV.map(({ path, label, icon:Icon }) => (
            <Link key={path} to={path}
              style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 16px', borderRadius:10, fontSize:13.5, fontWeight:600, textDecoration:'none', transition:'all .2s',
                background: loc.pathname===path ? 'var(--grad-main)' : 'rgba(255,255,255,0.05)',
                color: loc.pathname===path ? '#fff' : 'var(--text-2)' }}>
              <Icon size={15}/> {label}
            </Link>
          ))}
        </div>

        <Routes>
          <Route index element={<AdminOverview/>}/>
          <Route path="users" element={<AdminUsers/>}/>
          <Route path="contacts" element={<AdminContacts/>}/>
        </Routes>
      </div>
    </MainLayout>
  );
}
