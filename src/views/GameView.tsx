import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useGame } from '../hooks/useGame';
import { MemoryBoard } from '../components/MemoryBoard';
import { DIFFICULTY_CONFIG, type Difficulty } from '../types';
import { generateId, formatTime } from '../utils/gameUtils';

export const GameView: React.FC = () => {
  const { state, setView, addLeaderboardEntry } = useAppContext();
  const { game, startGame, flipCard, pauseGame, resetGame } = useGame(state.images);
  const [selectedDiff, setSelectedDiff] = useState<Difficulty>(state.settings.difficulty);
  const [nameInput, setNameInput] = useState(state.settings.playerName);
  const [scoreSaved, setScoreSaved] = useState(false);

  const handleSaveScore = () => {
    if (game.status !== 'won' || scoreSaved) return;
    addLeaderboardEntry({
      id: generateId(),
      playerName: nameInput || 'Anonymous',
      score: game.score,
      moves: game.moves,
      timeSeconds: game.timeElapsed,
      difficulty: game.difficulty,
      totalPairs: game.totalPairs,
      date: Date.now(),
    });
    setScoreSaved(true);
  };

  if (game.status === 'idle') {
    return (
      <div className="fade-in" style={{ maxWidth: 700, margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
        {/* Hero */}
        <div className="float-anim" style={{ fontSize: '5rem', marginBottom: 16 }}>🎴</div>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: 12 }}>
          Memory Challenge
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1rem', marginBottom: 40, lineHeight: 1.6 }}>
          Flip cards to find matching image pairs. The faster and fewer moves, the higher your score!
        </p>

        {/* Player Name */}
        <div style={{ marginBottom: 28 }}>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#94a3b8', fontSize: '0.85rem', letterSpacing: 1 }}>YOUR NAME</label>
          <input
            id="input-player-name-game"
            className="input-focus"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            maxLength={24}
            placeholder="Enter your name…"
            style={{ width: '100%', maxWidth: 320, background: 'rgba(18,18,26,0.8)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 12, padding: '11px 16px', color: '#e2e8f0', fontSize: '0.95rem', textAlign: 'center' }}
          />
        </div>

        {/* Difficulty Selection */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontWeight: 600, color: '#94a3b8', fontSize: '0.85rem', letterSpacing: 1, marginBottom: 14 }}>SELECT DIFFICULTY</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => {
              const cfg = DIFFICULTY_CONFIG[d];
              const active = selectedDiff === d;
              return (
                <button
                  key={d}
                  id={`diff-${d}`}
                  onClick={() => setSelectedDiff(d)}
                  style={{
                    padding: '18px 28px', borderRadius: 16, cursor: 'pointer',
                    border: active ? '2px solid rgba(124,58,237,0.7)' : '2px solid rgba(42,42,61,0.6)',
                    background: active ? 'rgba(124,58,237,0.18)' : 'rgba(18,18,26,0.7)',
                    transition: 'all 0.25s', minWidth: 140, textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: d === 'easy' ? '1.6rem' : d === 'medium' ? '1.6rem' : '1.6rem', marginBottom: 6 }}>
                    {d === 'easy' ? '🌱' : d === 'medium' ? '🔥' : '💀'}
                  </div>
                  <div className={active ? 'gradient-text' : ''} style={{ fontWeight: 800, fontSize: '1.1rem', color: active ? undefined : '#e2e8f0' }}>
                    {cfg.label}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: 6 }}>
                    {cfg.pairs} pairs · {cfg.timeLimit > 0 ? `${cfg.timeLimit}s` : 'no limit'}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.72rem' }}>
                    ×{cfg.scoreMultiplier} score
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {state.images.length < DIFFICULTY_CONFIG[selectedDiff].pairs && (
          <div style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 12, padding: '12px 20px', marginBottom: 24, color: '#f59e0b', fontSize: '0.85rem' }}>
            ⚠️ You need at least {DIFFICULTY_CONFIG[selectedDiff].pairs} images in the gallery to play {selectedDiff} mode.{' '}
            <button onClick={() => setView('gallery')} style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer', textDecoration: 'underline', fontWeight: 700 }}>Add images →</button>
          </div>
        )}

        <button
          id="btn-start-game"
          onClick={() => startGame(selectedDiff)}
          disabled={state.images.length < DIFFICULTY_CONFIG[selectedDiff].pairs}
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            border: 'none', borderRadius: 16, color: '#fff',
            padding: '16px 48px', fontSize: '1.1rem', fontWeight: 800,
            cursor: state.images.length < DIFFICULTY_CONFIG[selectedDiff].pairs ? 'not-allowed' : 'pointer',
            opacity: state.images.length < DIFFICULTY_CONFIG[selectedDiff].pairs ? 0.5 : 1,
            boxShadow: '0 8px 32px rgba(124,58,237,0.4)', transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; }}
        >
          🚀 Start Game
        </button>

        {/* How to play */}
        <div style={{ marginTop: 48, display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '👁️', text: 'Cards preview briefly' },
            { icon: '🃏', text: 'Flip two cards' },
            { icon: '✨', text: 'Match all pairs to win' },
          ].map(tip => (
            <div key={tip.icon} style={{ background: 'rgba(18,18,26,0.6)', border: '1px solid rgba(42,42,61,0.6)', borderRadius: 12, padding: '16px 20px', textAlign: 'center', minWidth: 130 }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{tip.icon}</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{tip.text}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Won / Lost modal
  if (game.status === 'won' || game.status === 'lost') {
    const won = game.status === 'won';
    return (
      <div className="fade-in" style={{ maxWidth: 500, margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
        <div className="float-anim" style={{ fontSize: '5rem', marginBottom: 16 }}>{won ? '🎉' : '💔'}</div>
        <h2 className={won ? 'gradient-text' : 'gradient-text-gold'} style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 12 }}>
          {won ? 'You Won!' : 'Time\'s Up!'}
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '28px 0', textAlign: 'center' }}>
          {[
            { label: 'Score', value: game.score.toLocaleString(), color: '#c4b5fd' },
            { label: 'Moves', value: game.moves, color: '#67e8f9' },
            { label: 'Time', value: formatTime(game.timeElapsed), color: '#fbbf24' },
            { label: 'Pairs', value: `${game.matchedPairs}/${game.totalPairs}`, color: '#34d399' },
          ].map(stat => (
            <div key={stat.label} style={{ background: 'rgba(18,18,26,0.8)', border: '1px solid rgba(42,42,61,0.8)', borderRadius: 14, padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {won && !scoreSaved && (
          <div style={{ marginBottom: 20 }}>
            <input
              id="input-save-name"
              className="input-focus"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              placeholder="Your name for leaderboard"
              style={{ width: '100%', background: 'rgba(18,18,26,0.8)', border: '1px solid rgba(42,42,61,0.9)', borderRadius: 10, padding: '10px 14px', color: '#e2e8f0', fontSize: '0.9rem', marginBottom: 10 }}
            />
            <button
              id="btn-save-score"
              onClick={handleSaveScore}
              style={{ width: '100%', background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', border: 'none', borderRadius: 12, color: '#fff', padding: '13px', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer' }}
            >
              💾 Save to Leaderboard
            </button>
          </div>
        )}
        {scoreSaved && <div style={{ color: '#34d399', fontWeight: 700, marginBottom: 20 }}>✅ Score saved!</div>}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={resetGame} style={{ padding: '12px 28px', borderRadius: 12, background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', color: '#c4b5fd', fontWeight: 700, cursor: 'pointer' }}>
            🔄 Play Again
          </button>
          <button onClick={() => setView('leaderboard')} style={{ padding: '12px 28px', borderRadius: 12, background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: '#fbbf24', fontWeight: 700, cursor: 'pointer' }}>
            🏆 Leaderboard
          </button>
        </div>
      </div>
    );
  }

  return <MemoryBoard game={game} onFlip={flipCard} onPause={pauseGame} onReset={resetGame} />;
};
