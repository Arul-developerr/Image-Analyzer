import React from 'react';
import { useAppContext } from '../context/AppContext';
import { DIFFICULTY_CONFIG } from '../types';

export const HomeView: React.FC = () => {
  const { state, setView } = useAppContext();

  const topScore = state.leaderboard[0];

  return (
    <div className="fade-in" style={{ maxWidth: 900, margin: '0 auto', padding: '0 1rem' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', padding: '40px 0 50px' }}>
        <div className="float-anim" style={{ fontSize: '6rem', marginBottom: 20 }}>🧠</div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
          <span className="gradient-text">MemoryVault</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto 36px', lineHeight: 1.7 }}>
          Challenge your memory with beautiful image-based card-matching puzzles. 
          Train your brain, beat your score, rise the leaderboard.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            id="home-btn-play"
            onClick={() => setView('game')}
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              border: 'none', borderRadius: 14, color: '#fff',
              padding: '15px 40px', fontSize: '1rem', fontWeight: 800,
              cursor: 'pointer', boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 40px rgba(124,58,237,0.5)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 32px rgba(124,58,237,0.4)'; }}
          >
            🎮 Play Now
          </button>
          <button
            id="home-btn-gallery"
            onClick={() => setView('gallery')}
            style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(42,42,61,0.8)',
              borderRadius: 14, color: '#e2e8f0', padding: '15px 36px',
              fontSize: '1rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            🖼️ Manage Images
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 40, flexWrap: 'wrap' }}>
        {[
          { label: 'Images', value: state.images.length, icon: '🖼️' },
          { label: 'Games Played', value: state.leaderboard.length, icon: '🎮' },
          { label: 'Top Score', value: topScore ? topScore.score.toLocaleString() : '—', icon: '🏆' },
          { label: 'Best Player', value: topScore ? topScore.playerName : '—', icon: '👑' },
        ].map(stat => (
          <div key={stat.label} style={{
            flex: '1 1 150px', background: 'rgba(18,18,26,0.7)',
            backdropFilter: 'blur(12px)', border: '1px solid rgba(42,42,61,0.8)',
            borderRadius: 16, padding: '20px 18px',
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{stat.icon}</div>
            <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stat.value}</div>
            <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: 4, fontWeight: 500 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Difficulty Overview */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: 18 }}>🎯 Choose Your Challenge</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {(['easy', 'medium', 'hard'] as const).map(d => {
            const cfg = DIFFICULTY_CONFIG[d];
            return (
              <div
                key={d}
                className="img-card-hover"
                onClick={() => setView('game')}
                style={{
                  background: 'rgba(18,18,26,0.7)', backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16, padding: 24,
                  cursor: 'pointer', position: 'relative', overflow: 'hidden',
                }}
              >
                <div className={`badge-${d}`} style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 700, marginBottom: 14, letterSpacing: 1 }}>
                  {d.toUpperCase()}
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: 6 }}>{cfg.label} Mode</div>
                <div style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.7 }}>
                  {cfg.pairs} image pairs<br />
                  {cfg.timeLimit > 0 ? `${cfg.timeLimit}s time limit` : 'No time limit'}<br />
                  ×{cfg.scoreMultiplier} score multiplier
                </div>
                <div style={{ position: 'absolute', bottom: 12, right: 14, fontSize: '2.5rem', opacity: 0.15 }}>
                  {d === 'easy' ? '🌱' : d === 'medium' ? '🔥' : '💀'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Scores */}
      {state.leaderboard.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontWeight: 800, fontSize: '1.3rem' }}>📊 Recent Scores</h2>
            <button onClick={() => setView('leaderboard')} style={{ background: 'none', border: 'none', color: '#7c3aed', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem' }}>
              View all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {state.leaderboard.slice(0, 3).map((e, i) => (
              <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(18,18,26,0.6)', border: '1px solid rgba(42,42,61,0.6)', borderRadius: 12, padding: '12px 16px' }}>
                <div style={{ fontSize: '1.2rem' }}>{['🥇', '🥈', '🥉'][i] || `#${i + 1}`}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{e.playerName}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{e.difficulty} · {e.moves} moves</div>
                </div>
                <div className="gradient-text" style={{ fontWeight: 800, fontSize: '1.1rem' }}>{e.score.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
