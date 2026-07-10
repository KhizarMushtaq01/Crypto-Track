import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function AuthCallbackPage() {
  const nav = useNavigate();
  const { setTokens, fetchUser } = useAuthStore();
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const at = p.get('accessToken'), rt = p.get('refreshToken'), err = p.get('error');
    if (err) { toast.error('OAuth sign-in failed'); nav('/auth'); return; }
    if (at) { setTokens(at, rt); fetchUser().then(() => nav('/dashboard')); }
    else nav('/auth');
  }, []);
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16 }}>
      <Loader size={36} style={{ color:'var(--cyan)', animation:'spin .8s linear infinite' }}/>
      <p style={{ color:'var(--text-2)', fontSize:15 }}>Completing sign-in…</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
