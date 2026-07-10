import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ExternalLink, Clock, RefreshCw, Newspaper } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import { newsAPI } from '../services/api';
import { timeAgo } from '../utils/format';

const CATEGORIES = ['all','crypto','bitcoin','ethereum','defi','nft','stocks','regulation'];

function ArticleCard({ a, featured = false, index = 0 }) {
  const ts = typeof a.datetime === 'number' ? new Date(a.datetime * 1000) : new Date(a.datetime);
  return (
    <motion.a href={a.url||'#'} target="_blank" rel="noopener noreferrer"
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: index*0.04 }}
      style={{ display:'block', textDecoration:'none', cursor:'pointer' }}>
      <div className="card card-hover" style={{ overflow:'hidden', height:'100%' }}>
        {(featured || a.image) && a.image && a.image !== '#' && (
          <div style={{ width:'100%', height: featured ? 220 : 140, overflow:'hidden', background:'rgba(255,255,255,0.04)' }}>
            <img src={a.image} alt={a.headline} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform .35s' }}
              onMouseEnter={e=>e.target.style.transform='scale(1.04)'}
              onMouseLeave={e=>e.target.style.transform='scale(1)'}
              onError={e=>e.target.parentElement.style.display='none'} />
          </div>
        )}
        <div style={{ padding: featured ? '20px 22px' : '16px 18px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10, flexWrap:'wrap' }}>
            <span className="badge badge-cyan" style={{ fontSize:11 }}>{a.source||'News'}</span>
            {featured && <span className="badge badge-purple" style={{ fontSize:11 }}>Featured</span>}
            <span style={{ display:'flex', alignItems:'center', gap:4, fontSize:11.5, color:'var(--text-3)', marginLeft:'auto' }}>
              <Clock size={10}/> {timeAgo(ts)}
            </span>
          </div>
          <h3 style={{ fontWeight:700, fontSize: featured ? 17 : 14, lineHeight:1.4, marginBottom:8, color:'var(--text-1)',
            display:'-webkit-box', WebkitLineClamp: featured ? 3 : 2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
            {a.headline}
          </h3>
          {a.summary && (
            <p style={{ fontSize:13, color:'var(--text-2)', lineHeight:1.7,
              display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
              {a.summary}
            </p>
          )}
          <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:12, fontSize:12.5, color:'var(--cyan)', fontWeight:600 }}>
            Read more <ExternalLink size={11}/>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export default function NewsPage() {
  const [category, setCategory] = useState('all');

  const { data: news = [], isLoading, refetch, isFetching } = useQuery({
    queryKey: ['news'],
    queryFn: () => newsAPI.getNews().then(r => r.data),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 60000,
  });

  const featured = news[0];
  const rest = news.slice(1);

  return (
    <MainLayout>
      <div style={{ paddingTop:8, display:'flex', flexDirection:'column', gap:24 }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <h1 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:4 }}>Market News</h1>
            <p style={{ fontSize:13.5, color:'var(--text-3)' }}>Latest crypto & financial headlines</p>
          </div>
          <button onClick={() => refetch()} disabled={isFetching} className="btn btn-ghost btn-sm">
            <RefreshCw size={14} style={{ animation: isFetching ? 'spin .8s linear infinite' : 'none' }}/>
            {isFetching ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {/* Categories */}
        <div className="pill-row">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`pill${category===c?' active':''}`}
              style={{ textTransform: c==='all' ? 'none' : 'capitalize' }}>
              {c}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:16 }}>
            {Array.from({length:6}).map((_,i) => <div key={i} className="skeleton" style={{ height:240, borderRadius:14 }}/>)}
          </div>
        ) : news.length === 0 ? (
          <div className="card" style={{ padding:'64px 24px', textAlign:'center' }}>
            <Newspaper size={48} style={{ opacity:.18, margin:'0 auto 16px' }}/>
            <h3 style={{ fontWeight:700, marginBottom:8 }}>No news available</h3>
            <p style={{ fontSize:13.5, color:'var(--text-3)', maxWidth:360, margin:'0 auto' }}>
              Connect a news API key (Finnhub) in your backend .env to fetch live market news.
            </p>
          </div>
        ) : (
          <>
            {/* Featured + 2-col */}
            <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:16, alignItems:'start' }}>
              {featured && <ArticleCard a={featured} featured />}
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {rest.slice(0,2).map((a,i) => <ArticleCard key={i} a={a} index={i+1}/>)}
              </div>
            </div>

            {/* Grid */}
            {rest.length > 2 && (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
                {rest.slice(2).map((a,i) => <ArticleCard key={i} a={a} index={i+3}/>)}
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        @media(max-width:900px){
          .news-hero{ grid-template-columns:1fr !important; }
          .news-grid{ grid-template-columns:1fr 1fr !important; }
        }
        @media(max-width:600px){
          .news-grid{ grid-template-columns:1fr !important; }
        }
      `}</style>
    </MainLayout>
  );
}
