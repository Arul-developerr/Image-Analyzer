import React from 'react';
import { DIFFICULTY_CONFIG, type GameState } from '../types';
import { ImageCard } from './ImageCard';
import { formatTime } from '../utils/gameUtils';

interface MemoryBoardProps {
  game: GameState;
  onFlip: (id: string) => void;
  onPause: () => void;
  onReset: () => void;
}

export const MemoryBoard: React.FC<MemoryBoardProps> = ({ game, onFlip, onPause, onReset }) => {
  const cfg = DIFFICULTY_CONFIG[game.difficulty];
  const timeLeft = cfg.timeLimit > 0 ? cfg.timeLimit - game.timeElapsed : null;
  const timerPercent = timeLeft != null ? Math.max(0, (timeLeft / cfg.timeLimit) * 100) : 100;
  const timerColor = timerPercent > 50 ? '#10b981' : timerPercent > 25 ? '#f59e0b' : '#ef4444';

  // Grid columns: easy=3, medium=4, hard=4 or 5
  const cols = game.totalPairs <= 6 ? 3 : game.totalPairs <= 8 ? 4 : 5;

  const isPaused = game.status === 'paused';

  return (
    <div className="fade-in" style={{ maxWidth: 900, margin: '0 auto', padding: '0 1rem' }}>
      {/* HUD Row */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(18,18,26,0.8)', backdropFilter: 'blur(12px)',
        border: '1px solid rgba(42,42,61,0.8)', borderRadius: 16,
        padding: '12px 20px', marginBottom: 20, gap: 12, flexWrap: 'wrap',
      }}>
        {/* Score */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: '#64748b', letterSpacing: 2, fontWeight: 600 }}>SCORE</div>
          <div className="gradient-text" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            {game.score > 0 ? game.score : '—'}
          </div>
        </div>

        {/* Pairs */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: '#64748b', letterSpacing: 2, fontWeight: 600 }}>PAIRS</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#e2e8f0' }}>
            {game.matchedPairs}<span style={{ color: '#64748b' }}>/{game.totalPairs}</span>
          </div>
        </div>

        {/* Timer */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: '#64748b', letterSpacing: 2, fontWeight: 600 }}>
            {timeLeft != null ? 'TIME LEFT' : 'ELAPSED'}
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: timerColor, fontFamily: 'monospace' }}>
            {timeLeft != null ? formatTime(timeLeft) : formatTime(game.timeElapsed)}
          </div>
        </div>

        {/* Moves */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: '#64748b', letterSpacing: 2, fontWeight: 600 }}>MOVES</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#e2e8f0' }}>{game.moves}</div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            id="btn-pause"
            onClick={onPause}
            style={{
              background: isPaused ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(124,58,237,0.4)', borderRadius: 8,
              color: '#e2e8f0', padding: '6px 14px', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem',
            }}
            aria-label={isPaused ? 'Resume game' : 'Pause game'}
          >
            {isPaused ? '▶ Resume' : '⏸ Pause'}
          </button>
          <button
            id="btn-reset"
            onClick={onReset}
            style={{
              background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 8, color: '#ef4444', padding: '6px 14px', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.8rem',
            }}
            aria-label="Reset game"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {timeLeft != null && (
        <div style={{ height: 4, background: 'rgba(42,42,61,0.8)', borderRadius: 4, marginBottom: 16, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${timerPercent}%`,
            background: `linear-gradient(90deg, ${timerColor}, ${timerColor}99)`,
            borderRadius: 4, transition: 'width 1s linear, background 0.3s',
          }} />
        </div>
      )}

      {/* Paused Overlay */}
      {isPaused && (
        <div style={{
          position: 'absolute', inset: 0, background: 'rgba(10,10,15,0.85)',
          backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 20, borderRadius: 16,
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 12 }}>⏸</div>
            <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>Game Paused</div>
            <p style={{ color: '#64748b', marginTop: 8 }}>Click Resume to continue</p>
          </div>
        </div>
      )}

      {/* Card Grid */}
      <div
        role="grid"
        aria-label="Memory card grid"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 12,
          position: 'relative',
        }}
      >
        {game.cards.map(card => (
          <ImageCard
            key={card.id}
            card={card}
            onClick={onFlip}
            disabled={isPaused || game.status !== 'playing'}
          />
        ))}
      </div>
    </div>
  );
};
